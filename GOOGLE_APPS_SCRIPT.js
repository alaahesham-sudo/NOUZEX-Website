function doPost(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet();
    const postData = e.postData ? e.postData.contents : JSON.stringify(e.parameter);
    const data = JSON.parse(postData);
    
    // Function to get Cairo time
    function getCairoTime() {
      const now = new Date();
      // Cairo is UTC+2
      const cairoOffset = 2 * 60; // 2 hours in minutes
      const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
      const cairoTime = new Date(utc + (cairoOffset * 60000));
      
      // Format: YYYY-MM-DD HH:MM:SS
      const year = cairoTime.getFullYear();
      const month = String(cairoTime.getMonth() + 1).padStart(2, '0');
      const day = String(cairoTime.getDate()).padStart(2, '0');
      const hours = String(cairoTime.getHours()).padStart(2, '0');
      const minutes = String(cairoTime.getMinutes()).padStart(2, '0');
      const seconds = String(cairoTime.getSeconds()).padStart(2, '0');
      
      return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
    }
    
    Logger.log('Full data received: ' + JSON.stringify(data));
    
    if (data.type === 'career') {
      // Use the first sheet (gid=0) for careers
      let careerSheet = sheet.getSheets()[0];
      if (!careerSheet) {
        careerSheet = sheet.insertSheet('Career');
        careerSheet.appendRow(['Timestamp', 'Name', 'Email', 'Phone', 'Job Title', 'Experience', 'Country', 'How did you hear about us', 'Resume/CV Link', 'Cover Letter']);
      }
      
      // Check if headers exist, if not add them
      if (careerSheet.getLastRow() === 0) {
        careerSheet.appendRow(['Timestamp', 'Name', 'Email', 'Phone', 'Job Title', 'Experience', 'Country', 'How did you hear about us', 'Resume/CV Link', 'Cover Letter']);
      }
      
      // Get resume link
      let resumeLink = '';
      if (data.data && data.data.resumeLink) {
        resumeLink = data.data.resumeLink;
      } else if (data.resumeLink) {
        resumeLink = data.resumeLink;
      }
      
      Logger.log('Resume Link to save: ' + resumeLink);
      
      if (!resumeLink || resumeLink.trim() === '') {
        Logger.log('WARNING: Resume link is empty!');
      }
      
      // Use Cairo time instead of the timestamp from request
      const cairoTimestamp = getCairoTime();
      
      careerSheet.appendRow([
        cairoTimestamp,
        data.data ? (data.data.name || '') : '',
        data.data ? (data.data.email || '') : '',
        data.data ? (data.data.phone || '') : '',
        data.data ? (data.data.jobTitle || '') : '',
        data.data ? (data.data.experience || '') : '',
        data.data ? (data.data.country || '') : '',
        data.data ? (data.data.hearAboutUs || '') : '',
        resumeLink,
        data.data ? (data.data.coverLetter || '') : ''
      ]);
      
      Logger.log('Row added with resume link: ' + resumeLink);
      
      return ContentService.createTextOutput(JSON.stringify({success: true, resumeLink: resumeLink}))
        .setMimeType(ContentService.MimeType.JSON);
    } else if (data.type === 'contact') {
      // Use the second sheet (gid=874237742) for contact
      let contactSheet = sheet.getSheets()[1];
      if (!contactSheet) {
        contactSheet = sheet.insertSheet('Contact');
        contactSheet.appendRow(['Timestamp', 'Name', 'Email', 'Company', 'Phone', 'Country', 'How did you hear about us', 'Department', 'Service/Reason', 'Message']);
      }
      
      if (contactSheet.getLastRow() === 0) {
        contactSheet.appendRow(['Timestamp', 'Name', 'Email', 'Company', 'Phone', 'Country', 'How did you hear about us', 'Department', 'Service/Reason', 'Message']);
      }
      
      // Use Cairo time for contact form too
      const cairoTimestamp = getCairoTime();
      
      contactSheet.appendRow([
        cairoTimestamp,
        data.data ? (data.data.name || '') : '',
        data.data ? (data.data.email || '') : '',
        data.data ? (data.data.company || '') : '',
        data.data ? (data.data.phone || '') : '',
        data.data ? (data.data.country || '') : '',
        data.data ? (data.data.hearAboutUs || '') : '',
        data.data ? (data.data.department || '') : '',
        data.data ? (data.data.serviceReason || '') : '',
        data.data ? (data.data.message || '') : ''
      ]);
      
      return ContentService.createTextOutput(JSON.stringify({success: true}))
        .setMimeType(ContentService.MimeType.JSON);
    }
  } catch (error) {
    Logger.log('Error: ' + error.toString());
    Logger.log('Error stack: ' + error.stack);
    return ContentService.createTextOutput(JSON.stringify({success: false, error: error.toString()}))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
