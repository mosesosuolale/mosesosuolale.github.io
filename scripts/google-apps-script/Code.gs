/**
 * One-on-One booking webhook for mosesosuolale.github.io
 *
 * Bind this script to a Google Sheet (Extensions → Apps Script),
 * enable the Advanced Google Calendar service, then deploy as a Web App.
 * See SETUP.md in this folder.
 */

var OWNER_EMAIL = "mosesomat123@gmail.com";
var SHEET_HEADERS = [
  "Timestamp",
  "Name",
  "Email",
  "Phone / WhatsApp",
  "Topic",
  "Notes",
  "Preferred Date",
  "Preferred Time",
  "Timezone",
  "Google Meet Link",
  "Status"
];

function doGet() {
  return jsonResponse_({
    ok: true,
    message: "One-on-One booking webhook is running."
  });
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);

  try {
    var payload = parsePayload_(e);
    var name = String(payload.name || "").trim();
    var email = String(payload.email || "").trim();
    var phone = String(payload.phone || "").trim();
    var topic = String(payload.topic || "").trim();
    var notes = String(payload.notes || "").trim();
    var date = String(payload.date || "").trim();
    var time = String(payload.time || "").trim();
    var timezone = String(payload.timezone || "").trim() || Session.getScriptTimeZone();

    if (!name || !email) {
      return jsonResponse_({ ok: false, error: "Name and email are required." });
    }
    if (!isValidEmail_(email)) {
      return jsonResponse_({ ok: false, error: "A valid email address is required." });
    }

    var sheet = getLeadSheet_();
    var meet = createMeetEvent_({
      name: name,
      email: email,
      phone: phone,
      topic: topic,
      notes: notes,
      date: date,
      time: time,
      timezone: timezone
    });

    sheet.appendRow([
      new Date(),
      name,
      email,
      phone,
      topic,
      notes,
      date,
      time,
      timezone,
      meet.link || "",
      meet.status
    ]);

    MailApp.sendEmail({
      to: OWNER_EMAIL,
      subject: "One-on-One request from " + name,
      body: [
        "A new One-on-One conversation was requested.",
        "",
        "Name: " + name,
        "Email: " + email,
        "Phone / WhatsApp: " + (phone || "—"),
        "Topic: " + (topic || "—"),
        "Notes: " + (notes || "—"),
        "Preferred date: " + (date || "—"),
        "Preferred time: " + (time || "—"),
        "Timezone: " + timezone,
        "Google Meet: " + (meet.link || "Not generated"),
        "Status: " + meet.status
      ].join("\n")
    });

    return jsonResponse_({
      ok: true,
      meetLink: meet.link || "",
      status: meet.status
    });
  } catch (err) {
    return jsonResponse_({
      ok: false,
      error: String(err && err.message ? err.message : err)
    });
  } finally {
    lock.releaseLock();
  }
}

function parsePayload_(e) {
  if (!e || !e.postData || !e.postData.contents) {
    throw new Error("Missing request body.");
  }
  return JSON.parse(e.postData.contents);
}

function getLeadSheet_() {
  var spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  if (!spreadsheet) {
    throw new Error("Open this script from the Google Sheet via Extensions → Apps Script.");
  }
  var sheet = spreadsheet.getActiveSheet();
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(SHEET_HEADERS);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function createMeetEvent_(lead) {
  var window = eventWindow_(lead.date, lead.time, lead.timezone);
  var title = "One-on-One: " + lead.name + (lead.topic ? " · " + lead.topic : "");
  var description = [
    "One-on-One conversation requested from mosesosuolale.github.io",
    "",
    "Name: " + lead.name,
    "Email: " + lead.email,
    "Phone / WhatsApp: " + (lead.phone || "—"),
    "Topic: " + (lead.topic || "—"),
    "Notes: " + (lead.notes || "—"),
    "Preferred time: " + lead.date + " " + lead.time + " (" + lead.timezone + ")"
  ].join("\n");

  try {
    return createMeetWithAdvancedCalendar_(title, description, window, lead);
  } catch (advancedError) {
    return createMeetWithCalendarApp_(title, description, window, lead, advancedError);
  }
}

function createMeetWithAdvancedCalendar_(title, description, window, lead) {
  if (typeof Calendar === "undefined" || !Calendar.Events) {
    throw new Error("Advanced Calendar service is not enabled.");
  }

  var event = Calendar.Events.insert(
    {
      summary: title,
      description: description,
      start: { dateTime: window.start, timeZone: window.timeZone },
      end: { dateTime: window.end, timeZone: window.timeZone },
      attendees: [{ email: OWNER_EMAIL }, { email: lead.email }],
      conferenceData: {
        createRequest: {
          requestId: Utilities.getUuid(),
          conferenceSolutionKey: { type: "hangoutsMeet" }
        }
      }
    },
    "primary",
    {
      conferenceDataVersion: 1,
      sendUpdates: "all"
    }
  );

  var link = meetLinkFromEvent_(event);
  if (!link && event && event.id) {
    Utilities.sleep(800);
    link = meetLinkFromEvent_(Calendar.Events.get("primary", event.id));
  }

  return {
    link: link,
    status: link ? "Invite sent" : "Event created — Meet link pending"
  };
}

function createMeetWithCalendarApp_(title, description, window, lead, advancedError) {
  var start = new Date(window.start);
  var end = new Date(window.end);
  var event = CalendarApp.getDefaultCalendar().createEvent(title, start, end, {
    description:
      description +
      "\n\nAdvanced Calendar Meet creation was unavailable: " +
      String(advancedError && advancedError.message ? advancedError.message : advancedError),
    guests: OWNER_EMAIL + "," + lead.email,
    sendInvites: true
  });

  return {
    link: "",
    status:
      "Logged with CalendarApp fallback" +
      (event ? "" : " — event not created")
  };
}

function eventWindow_(date, time, timezone) {
  var safeDate = date || Utilities.formatDate(new Date(), timezone, "yyyy-MM-dd");
  var safeTime = time || "10:00";
  var start = safeDate + "T" + safeTime + ":00";
  return {
    start: start,
    end: addMinutesToLocal_(safeDate, safeTime, 30),
    timeZone: timezone
  };
}

function addMinutesToLocal_(date, time, minutes) {
  var parts = String(time).split(":");
  var utc = Date.UTC(
    Number(date.slice(0, 4)),
    Number(date.slice(5, 7)) - 1,
    Number(date.slice(8, 10)),
    Number(parts[0] || 0),
    Number(parts[1] || 0)
  );
  var next = new Date(utc + minutes * 60000);
  return (
    next.getUTCFullYear() +
    "-" +
    pad_(next.getUTCMonth() + 1) +
    "-" +
    pad_(next.getUTCDate()) +
    "T" +
    pad_(next.getUTCHours()) +
    ":" +
    pad_(next.getUTCMinutes()) +
    ":00"
  );
}

function meetLinkFromEvent_(event) {
  if (!event) return "";
  if (event.hangoutLink) return event.hangoutLink;
  var entries =
    event.conferenceData && event.conferenceData.entryPoints
      ? event.conferenceData.entryPoints
      : [];
  for (var i = 0; i < entries.length; i += 1) {
    if (entries[i].entryPointType === "video" && entries[i].uri) {
      return entries[i].uri;
    }
  }
  return "";
}

function isValidEmail_(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function pad_(value) {
  return String(value).padStart(2, "0");
}

function jsonResponse_(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}
