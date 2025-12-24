// =========================================
// משתנה גלובלי - בדיקת חיבור ל-LMS
// =========================================
// משתנה לבדיקה אם החיבור ל-LMS פעיל
let isScormConnected = false;

// =========================================
// אתחול הקוד לאחר טעינת הדף המלא
// =========================================
document.addEventListener("DOMContentLoaded", function () { // ממתין לטעינת הדף המלא לפני הרצת הקוד

  // =========================================
  // אינטגרציה עם SCORM - כפי שנלמד בקורס
  // =========================================
  // בודק אם ספריית העזר SCORM קיימת וטעונה
  if (!window.pipwerks || !pipwerks.SCORM) {
    console.warn('[SCORM] Wrapper not found.');
  } else {
    // מאתחל חיבור ל-LMS
    isScormConnected = pipwerks.SCORM.init();
    if (!isScormConnected) {
      console.error('[SCORM] init() failed.');
    } else {
      // אם החיבור הצליח, מאחזר נתוני לומד
      fetchLearnerData();
    }
  }

  // =========================================
  // פונקציונליות חיפוש מוקדי שירות
  // =========================================
  // מאחזר את האלמנטים הקשורים לחיפוש מהדף
  const searchInput = document.getElementById("searchInput"); // מאחזר את שדה החיפוש מהדף
  const searchButton = document.getElementById("searchButton"); // מאחזר את כפתור החיפוש
  const serviceCards = document.querySelectorAll(".service-card"); // מאחזר את כל כרטיסי השירות מהדף
  const noResults = document.getElementById("noResults"); // מאחזר את הודעת "לא נמצאו תוצאות"

  // פונקציה להצגת כל הכרטיסים
  function showAllCards() {
    serviceCards.forEach(function (card) { // עובר על כל כרטיס שירות
      card.style.display = ""; // מציג את כל הכרטיסים
    });
    noResults.style.display = "none"; // מסתיר את הודעת "לא נמצאו תוצאות"
  }

  // פונקציה לביצוע החיפוש
  function performSearch() {
    const searchText = searchInput.value.trim(); // שומר את הטקסט שהוקלד ומסיר רווחים מיותרים
    
    // אם השדה ריק, מציג את כל הכרטיסים
    if (searchText === "") {
      showAllCards(); // מציג את כל הכרטיסים
      return; // יוצא מהפונקציה
    }
    
    let hasVisibleCards = false; // משתנה לבדיקה אם יש כרטיסים גלויים

    serviceCards.forEach(function (card) { // עובר על כל כרטיס שירות
      const title = card.getAttribute("data-title"); // מאחזר את כותרת הכרטיס מתכונת data-title
      if (title.includes(searchText)) { // בודק אם הכותרת מכילה את טקסט החיפוש
        card.style.display = ""; // מציג את הכרטיס אם נמצא התאמה
        hasVisibleCards = true; // מסמן שיש כרטיסים גלויים
      } else { // אם לא נמצאה התאמה
        card.style.display = "none"; // מסתיר את הכרטיס
      }
    });

    noResults.style.display = hasVisibleCards ? "none" : "block"; // מציג/מסתיר הודעת "לא נמצאו תוצאות" בהתאם
  }

  // מאזין ללחיצה על כפתור החיפוש
  if (searchButton) {
    searchButton.addEventListener("click", performSearch); // מפעיל את החיפוש בלחיצה על הכפתור
  }

  // מאזין ללחיצה על Enter בשדה החיפוש
  if (searchInput) {
    searchInput.addEventListener("keypress", function (e) { // מאזין ללחיצת מקש
      if (e.key === "Enter") { // בודק אם נלחץ מקש Enter
        e.preventDefault(); // מונע את הפעולה הברירת מחדל
        performSearch(); // מפעיל את החיפוש
      }
    });
    
    // מאזין לשינוי בשדה החיפוש - אם השדה נוקה, מציג את כל הכרטיסים
    searchInput.addEventListener("input", function () { // מאזין לשינוי בשדה החיפוש
      if (searchInput.value.trim() === "") { // בודק אם השדה ריק
        showAllCards(); // מציג את כל הכרטיסים
      }
    });
  }

  // =========================================
  // טופס יצירת קשר צף
  // =========================================
  // מאחזר את האלמנטים הקשורים לטופס יצירת הקשר
  const contactBtn = document.getElementById("floatingContactBtn"); // מאחזר את כפתור יצירת הקשר הצף
  const contactForm = document.getElementById("floatingContactForm"); // מאחזר את טופס יצירת הקשר
  const closeBtn = document.getElementById("closeContactForm"); // מאחזר את כפתור הסגירה של הטופס
  const navContactLink = document.getElementById("navContactLink"); // מאחזר את קישור יצירת הקשר בתפריט הניווט

  function toggleContactForm() { // פונקציה לפתיחה/סגירה של טופס יצירת הקשר
    if (contactForm) { // בודק אם הטופס קיים
      contactForm.classList.toggle("active"); // מוסיף/מסיר את המחלקה "active" להצגה/הסתרה
    }
  }

  function openContactForm() { // פונקציה לפתיחת טופס יצירת הקשר
    if (contactForm) { // בודק אם הטופס קיים
      contactForm.classList.add("active"); // מוסיף את המחלקה "active" להצגת הטופס
    }
  }

  if (contactBtn) { // בודק אם כפתור יצירת הקשר קיים
    contactBtn.addEventListener("click", toggleContactForm); // מאזין ללחיצה על הכפתור ומפעיל את הפונקציה
  }

  if (closeBtn) { // בודק אם כפתור הסגירה קיים
    closeBtn.addEventListener("click", toggleContactForm); // מאזין ללחיצה על כפתור הסגירה ומפעיל את הפונקציה
  }

  if (navContactLink) { // בודק אם קישור יצירת הקשר בתפריט קיים
    navContactLink.addEventListener("click", function (e) { // מאזין ללחיצה על הקישור בתפריט
      e.preventDefault(); // מונע את הפעולה הברירת מחדל של הקישור
      openContactForm(); // פותח את טופס יצירת הקשר
    });
  }

  // =========================================
  // אימות ושליחת טופס יצירת קשר
  // =========================================
  // מאחזר את האלמנטים הקשורים לטופס יצירת הקשר
  const contactFormElement = document.getElementById("contactForm"); // מאחזר את הטופס עצמו
  const contactNameInput = document.getElementById("contactName"); // מאחזר את שדה השם
  const contactEmailInput = document.getElementById("contactEmail"); // מאחזר את שדה האימייל
  const contactMessageInput = document.getElementById("contactMessage"); // מאחזר את שדה ההודעה
  const submitBtn = document.getElementById("submitBtn"); // מאחזר את כפתור השליחה
  const submitBtnWrapper = document.getElementById("submitBtnWrapper"); // מאחזר את העטיפה של כפתור השליחה
  const submitBtnHelper = document.getElementById("submitBtnHelper"); // מאחזר את אלמנט ההודעה הגלויה

  // =========================================
  // פונקציות עזר לטופס יצירת קשר
  // =========================================
  
  // פונקציה ליצירת הודעת ה-tooltip - בודקת אילו שדות חסרים
  function getTooltipMessage() {
    if (!contactNameInput || !contactEmailInput || !contactMessageInput) {
      return "";
    }
    
    const missingFields = []; // מערך לשמירת השדות החסרים
    
    // בודק אם שדה השם ריק
    if (contactNameInput.value.trim() === "") {
      missingFields.push("שם מלא");
    }
    
    // בודק אם שדה האימייל ריק או לא תקין
    if (contactEmailInput.value.trim() === "" || !contactEmailInput.validity.valid) {
      if (contactEmailInput.value.trim() === "") {
        missingFields.push("אימייל");
      } else if (!contactEmailInput.validity.valid) {
        missingFields.push("אימייל תקין");
      }
    }
    
    // בודק אם שדה ההודעה ריק
    if (contactMessageInput.value.trim() === "") {
      missingFields.push("הודעה");
    }
    
    // אם אין שדות חסרים, מחזיר מחרוזת ריקה
    if (missingFields.length === 0) {
      return "";
    }
    
    // מחזיר הודעה עם רשימת השדות החסרים
    return `אנא מלא את השדות הבאים: ${missingFields.join(", ")}`;
  }

  // פונקציה לעדכון ה-tooltip - מעדכנת את ההודעה המוצגת על הכפתור
  function updateTooltip() {
    if (submitBtnWrapper && submitBtn) {
      const tooltipMessage = getTooltipMessage();
      
      // מסיר tooltip קיים אם קיים כדי למנוע כפילויות
      const existingTooltip = bootstrap.Tooltip.getInstance(submitBtnWrapper);
      if (existingTooltip) {
        existingTooltip.dispose(); // משחרר את ה-tooltip הקיים
      }
      
      // אם הכפתור מושבת ויש הודעה, מציג tooltip והודעה גלויה
      if (submitBtn.disabled && tooltipMessage) {
        // מעדכן את ה-tooltip אם הכפתור מושבת
        submitBtnWrapper.setAttribute("data-bs-title", tooltipMessage);
        submitBtnWrapper.setAttribute("title", tooltipMessage);
        
        // מאתחל tooltip חדש עם הגדרות Bootstrap
        new bootstrap.Tooltip(submitBtnWrapper, {
          placement: 'top', // מיקום ה-tooltip - למעלה
          trigger: 'hover focus', // מופעל בעת ריחוף עכבר או מיקוד מקלדת
          html: false // לא מאפשר HTML בתוכן
        });
        
        // מציג הודעה גלויה לנגישות מקלדת
        if (submitBtnHelper) {
          submitBtnHelper.textContent = tooltipMessage;
          submitBtnHelper.style.display = 'block';
        }
      } else {
        // מסיר את ה-tooltip אם הכפתור פעיל (כל השדות מולאו)
        submitBtnWrapper.removeAttribute("data-bs-title");
        submitBtnWrapper.removeAttribute("title");
        
        // מסתיר את ההודעה הגלויה
        if (submitBtnHelper) {
          submitBtnHelper.textContent = '';
          submitBtnHelper.style.display = 'none';
        }
      }
    }
  }

  // פונקציה לבדיקה אם כל השדות החובה מולאו ותקינים
  function checkFormValidity() {
    if (contactNameInput && contactEmailInput && contactMessageInput && submitBtn) {
      // בודק את תקינות כל שדה בנפרד
      const isNameValid = contactNameInput.value.trim() !== ""; // שם לא ריק
      const isEmailValid = contactEmailInput.value.trim() !== "" && contactEmailInput.validity.valid; // אימייל לא ריק ותקין
      const isMessageValid = contactMessageInput.value.trim() !== ""; // הודעה לא ריקה
      
      // מפעיל/מכבה את הכפתור בהתאם למילוי כל השדות - רק אם הכל תקין הכפתור פעיל
      submitBtn.disabled = !(isNameValid && isEmailValid && isMessageValid);
      
      // מעדכן את ה-tooltip עם ההודעה המתאימה
      updateTooltip();
    }
  }

  if (contactFormElement) { // בודק אם הטופס קיים
    if (contactNameInput) { // בודק אם שדה השם קיים
      // =========================================
      // אימות שדה השם - מאפשר רק אותיות, רווחים, מקפים ואפוסטרופים
      // =========================================
      // מאזין להקלדה בשדה השם ומסנן תווים לא מותרים
      contactNameInput.addEventListener("input", function (e) { // מאזין להקלדה בשדה השם
        // מסיר כל תו שאינו אות (עברית/אנגלית), רווח, מקף או אפוסטרוף
        const filteredValue = this.value.replace(/[^א-תa-zA-Z\s'-]/g, '');
        if (this.value !== filteredValue) {
          this.value = filteredValue; // מעדכן את הערך רק אם היה שינוי
        }
        checkFormValidity(); // בודק את תקינות הטופס לאחר הסינון
      });

      // מונע הדבקה של תווים לא מותרים - מסנן גם טקסט מודבק
      contactNameInput.addEventListener("paste", function (e) { // מאזין להדבקה בשדה השם
        e.preventDefault(); // מונע את ההדבקה הברירת מחדל
        const pastedText = (e.clipboardData || window.clipboardData).getData('text'); // מאחזר את הטקסט המודבק
        // מסנן את הטקסט המודבק ומשאיר רק תווים מותרים
        const filteredText = pastedText.replace(/[^א-תa-zA-Z\s'-]/g, '');
        // שומר את מיקום הסמן לפני ההדבקה
        const start = this.selectionStart;
        const end = this.selectionEnd;
        // מכניס את הטקסט המסונן במיקום הנכון
        this.value = this.value.substring(0, start) + filteredText + this.value.substring(end);
        // מעדכן את מיקום הסמן לאחר ההדבקה
        this.setSelectionRange(start + filteredText.length, start + filteredText.length);
        checkFormValidity(); // בודק את תקינות הטופס לאחר ההדבקה
      });
    }

    if (contactEmailInput) { // בודק אם שדה האימייל קיים
      // =========================================
      // אימות שדה האימייל
      // =========================================
      // מאזין כשהמשתמש עוזב את השדה (blur) - בודק תקינות
      contactEmailInput.addEventListener("blur", function () { // מאזין כשהמשתמש עוזב את השדה
        // אם השדה לא ריק אבל האימייל לא תקין
        if (contactEmailInput.value.trim() !== "" && !contactEmailInput.validity.valid) {
          if (contactEmailInput.validity.typeMismatch) { // בודק אם פורמט האימייל לא תקין
            contactEmailInput.classList.add("is-invalid"); // מוסיף מחלקת Bootstrap להצגת שגיאה
          }
        } else if (contactEmailInput.validity.valid) {
          contactEmailInput.classList.remove("is-invalid"); // מסיר מחלקת שגיאה אם האימייל תקין
        }
        checkFormValidity(); // בודק את תקינות הטופס
      });

      // מאזין להקלדה בשדה האימייל - מסיר שגיאה אם האימייל כעת תקין
      contactEmailInput.addEventListener("input", function () { // מאזין להקלדה בשדה האימייל
        // אם הייתה שגיאה והאימייל כעת תקין, מסיר את מחלקת השגיאה
        if (contactEmailInput.classList.contains("is-invalid") && contactEmailInput.validity.valid) {
          contactEmailInput.classList.remove("is-invalid"); // מסיר מחלקת שגיאה אם האימייל כעת תקין
        }
        checkFormValidity(); // בודק את תקינות הטופס
      });
    }

    if (contactMessageInput) { // בודק אם שדה ההודעה קיים
      // =========================================
      // אימות שדה ההודעה
      // =========================================
      // מאזין להקלדה בשדה ההודעה - בודק אם השדה מולא
      contactMessageInput.addEventListener("input", function () { // מאזין להקלדה בשדה ההודעה
        checkFormValidity(); // בודק את תקינות הטופס
      });
    }

    // בודק את תקינות הטופס בהתחלה (כשהטופס נטען)
    checkFormValidity();

    // =========================================
    // טיפול בשליחת הטופס
    // =========================================
    // מאזין לשליחת הטופס
    contactFormElement.addEventListener("submit", function (e) { // מאזין לשליחת הטופס
      e.preventDefault(); // מונע את שליחת הטופס הברירת מחדל (שליחה לשרת)
      
      // בודק את תקינות הטופס לפני השליחה
      if (!contactFormElement.checkValidity()) { // אם הטופס לא תקין
        e.stopPropagation(); // עוצר את התפשטות האירוע
        
        // מוסיף מחלקת Bootstrap רק לשדה האימייל אם הוא לא תקין
        if (contactEmailInput && !contactEmailInput.validity.valid) {
          if (contactEmailInput.validity.typeMismatch) { // בודק אם פורמט האימייל לא תקין
            contactEmailInput.classList.add("is-invalid"); // מוסיף מחלקת Bootstrap לשגיאה
            contactFormElement.classList.add("was-validated"); // מוסיף מחלקת Bootstrap להצגת שגיאות
          }
        } else if (contactEmailInput && contactEmailInput.validity.valid) {
          contactEmailInput.classList.remove("is-invalid"); // מסיר מחלקת שגיאה אם האימייל תקין
        }
        
        // אם יש שדות ריקים אחרים, לא מציגים שגיאות - הכפתור כבר מושבת
        return; // עוצר את המשך הבדיקה - לא ממשיך לשליחה
      }
      
      // =========================================
      // אם כל השדות תקינים - מטפל בשליחה
      // =========================================
      // מציג הודעת אישור למשתמש
      alert("תודה! פנייתך התקבלה."); // מציג הודעת אישור בעברית
      
      // =========================================
      // SCORM - שליחת אינטראקציה ל-LMS
      // =========================================
      // יוצר נתוני אינטראקציה לשליחת טופס יצירת קשר
      const interaction = {
        id: 'contact_form_submission', // מזהה האינטראקציה
        type: 'fill-in', // סוג האינטראקציה
        student_response: `Name: ${contactNameInput.value.trim()}, Email: ${contactEmailInput.value.trim()}, Message: ${contactMessageInput.value.trim()}`, // תגובת הלומד (נתוני הטופס)
        result: 'correct', // תוצאה - נכון
        correct_responses: ['submitted'] // תשובה נכונה
      };
      
      // שולח את האינטראקציה ל-LMS
      sendInteractionsBatchToLMS([interaction]);
      
      // מסתיר את טופס יצירת הקשר לאחר השליחה
      if (contactForm) { // בודק אם טופס יצירת הקשר קיים
        contactForm.classList.remove("active"); // מסתיר את טופס יצירת הקשר
      }
      // מאפס את כל שדות הטופס
      contactFormElement.reset(); // מאפס את כל שדות הטופס
      contactFormElement.classList.remove("was-validated"); // מסיר מחלקת Bootstrap
      // מסיר מחלקות Bootstrap מכל השדות (שגיאות ואישורים)
      const inputs = contactFormElement.querySelectorAll("input, textarea");
      inputs.forEach(function(input) {
        input.classList.remove("is-invalid", "is-valid");
      });
      checkFormValidity(); // בודק את תקינות הטופס לאחר איפוס (כדי להשבית את הכפתור מחדש)
    });
  }

  // מאתחל את ה-tooltip בהתחלה (כשהדף נטען)
  if (submitBtnWrapper) {
    updateTooltip();
  }

  // =========================================
  // ניהול תפריט הניווט (המבורגר)
  // =========================================
  // מאחזר את האלמנטים הקשורים לתפריט הניווט
  const navbarToggler = document.querySelector('.navbar-toggler');
  const mainNavbar = document.getElementById('mainNavbar');
  const navbarTitleSubtitle = document.querySelector('.navbar-title-subtitle');

  if (navbarToggler && mainNavbar) {
    // פונקציה לסנכרון מצב aria-expanded עם המצב האמיתי של התפריט
    function syncAriaExpanded() {
      const isExpanded = mainNavbar.classList.contains('show');
      navbarToggler.setAttribute('aria-expanded', isExpanded.toString());
    }

    // פונקציה להסתרה/הצגה של הכותרת והתת-כותרת כשהתפריט נפתח/נסגר
    function toggleTitleSubtitle() {
      if (navbarTitleSubtitle) {
        if (mainNavbar.classList.contains('show')) {
          navbarTitleSubtitle.style.display = 'none'; // מסתיר כשהתפריט פתוח
        } else {
          navbarTitleSubtitle.style.display = ''; // מציג כשהתפריט סגור
        }
      }
    }

    // מאזין לאירועי Bootstrap collapse לסנכרון מצב התפריט
    mainNavbar.addEventListener('show.bs.collapse', function () {
      syncAriaExpanded();
      toggleTitleSubtitle();
    });

    mainNavbar.addEventListener('hide.bs.collapse', function () {
      syncAriaExpanded();
      toggleTitleSubtitle();
    });

    mainNavbar.addEventListener('shown.bs.collapse', function () {
      syncAriaExpanded();
      toggleTitleSubtitle();
    });

    mainNavbar.addEventListener('hidden.bs.collapse', function () {
      syncAriaExpanded();
      toggleTitleSubtitle();
    });

    // מעדכן גם בלחיצה על הכפתור לתגובה מיידית
    navbarToggler.addEventListener('click', function () {
      setTimeout(syncAriaExpanded, 50);
    });
  }

  // =========================================
  // סגירת תפריט ניווט בעת לחיצה על פריט בתפריט
  // =========================================
  // סוגר את תפריט הניווט כאשר המשתמש לוחץ על כל פריט בתפריט
  const navAboutLink = document.getElementById('navAboutLink');
  const navServicesLink = document.querySelector('a[href="#services"]');
  const aboutModal = document.getElementById('aboutModal');

  // פונקציה לסגירת תפריט הניווט
  function closeMobileMenu() {
    if (mainNavbar && mainNavbar.classList.contains('show')) {
      const bsCollapse = new bootstrap.Collapse(mainNavbar, {
        toggle: false
      });
      bsCollapse.hide();
    }
  }

  // סגירת תפריט בעת לחיצה על "אודות"
  if (navAboutLink && aboutModal && mainNavbar) {
    navAboutLink.addEventListener('click', function () {
      closeMobileMenu();
    });
  }

  // סגירת תפריט בעת לחיצה על "דברו אלינו" (משתמש במשתנה הקיים שהוגדר קודם)
  if (navContactLink && mainNavbar) {
    // מוסיף מאזין נוסף לסגירת התפריט (בנוסף למאזין הקיים לפתיחת הטופס)
    navContactLink.addEventListener('click', function (e) {
      closeMobileMenu();
    });
  }

  // סגירת תפריט בעת לחיצה על "מוקדי שירות"
  if (navServicesLink && mainNavbar) {
    navServicesLink.addEventListener('click', function () {
      closeMobileMenu();
    });
  }

  // =========================================
  // SCORM - אחזור נתונים מה-LMS
  // =========================================
  // פונקציה לאחזור נתוני הלומד מה-LMS
  function fetchLearnerData() {
    if (isScormConnected) {
      const learnerName = pipwerks.SCORM.get('cmi.core.student_name') || '';
      const learnerId = pipwerks.SCORM.get('cmi.core.student_id') || '';
      const status = pipwerks.SCORM.get('cmi.core.lesson_status') || '';
      const score = pipwerks.SCORM.get('cmi.core.score.raw') || '';

      // מדפיס את נתוני הלומד לקונסול
      console.log('--- SCORM Learner Data ---');
      console.log('Name = ' + learnerName);
      console.log('ID = ' + learnerId);
      console.log('Status = ' + status);
      console.log('Score = ' + score);
      console.log('---------------------------');

      // מזריק את שם הלומד לדף אם האלמנט קיים
      const nameEl = document.getElementById('learner-name');
      if (nameEl && learnerName) {
        nameEl.textContent = learnerName;
      }
    }
  }

  // =========================================
  // SCORM - שליחת אינטראקציות ל-LMS
  // =========================================
  // פונקציה לשליחת כל האינטראקציות בבת אחת (commit יחיד)
  function sendInteractionsBatchToLMS(interactions) {
    // בודק אם יש אינטראקציות לשליחה
    if (!Array.isArray(interactions) || interactions.length === 0) return;

    if (isScormConnected) {
      const scorm = pipwerks.SCORM;
      // מאחזר את מספר האינטראקציות הקיימות כדי להוסיף חדשות מבלי לדרוס קיימות
      let i = parseInt(scorm.get('cmi.interactions._count') || '0', 10);
      if (!Number.isFinite(i)) i = 0;

      // עובר על כל אינטראקציה ושולח אותה ל-LMS
      interactions.forEach((it) => {
        const base = `cmi.interactions.${i}`;
        scorm.set(`${base}.id`, it.id); // מזהה האינטראקציה
        scorm.set(`${base}.type`, it.type); // סוג האינטראקציה
        scorm.set(`${base}.student_response`, it.student_response); // תגובת הלומד
        scorm.set(`${base}.result`, it.result); // תוצאה (נכון/שגוי)
        scorm.set(`${base}.correct_responses.0.pattern`, it.correct_responses); // תשובה נכונה
        i += 1;
      });

      // שומר את כל הנתונים ב-LMS
      scorm.save();
    }
  }

}); // סוגר את הפונקציה שממתינה לטעינת הדף

// =========================================
// SCORM - ניתוק חיבור בעת סגירת הדף
// =========================================
// מאזין לאירוע יציאה מהדף
window.addEventListener('beforeunload', saveAndCloseSession);

// פונקציה לסגירת החיבור בעת יציאה מהדף
function saveAndCloseSession() {
  if (isScormConnected && window.pipwerks && pipwerks.SCORM) {
    pipwerks.SCORM.save(); // שומר את כל הנתונים ב-LMS
    pipwerks.SCORM.quit(); // סוגר את החיבור ל-LMS
  }
}
