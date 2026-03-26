function toggleSidebar() {
  document.getElementById("sidebar").classList.toggle("show");
}

 
const searchInput = document.getElementById("searchInput");
const courseList = document.getElementById("courseList");

if (searchInput) {
  searchInput.addEventListener("keyup", function () {
    let filter = searchInput.value.toLowerCase();
    let courses = courseList.getElementsByClassName("course-card");

    for (let i = 0; i < courses.length; i++) {
      let title = courses[i].getElementsByTagName("h3")[0].textContent.toLowerCase();

      if (title.includes(filter)) {
        courses[i].style.display = "block";
      } else {
        courses[i].style.display = "none";
      }
    }
  });
}

 
function openCourse(courseName) {
  localStorage.setItem("selectedCourse", courseName);
  window.location.href = "course.html";
}

 
let lessons = [
  "https://www.youtube.com/embed/HD13eq_Pmp8",
  "https://www.youtube.com/embed/pQN-pnXPaVg",
  "https://www.youtube.com/embed/W6NZfCO5SIk",
  "https://www.youtube.com/embed/3JluqTojuME"
];

let currentLesson = parseInt(localStorage.getItem("currentLesson")) || 0;
let completedLessons = parseInt(localStorage.getItem("completedLessons")) || 0;

const video = document.getElementById("courseVideo");
const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");
const courseTitle = document.getElementById("courseTitle");

 
if (courseTitle) {
  courseTitle.textContent = localStorage.getItem("selectedCourse") || "Course Player 🎥";
}

 
if (video) {
  video.src = lessons[currentLesson];
}

 
function updateProgress() {
  let percent = Math.floor((completedLessons / lessons.length) * 100);

  if (progressFill) progressFill.style.width = percent + "%";
  if (progressText) progressText.textContent = percent + "% Completed";

  localStorage.setItem("completedLessons", completedLessons);
  localStorage.setItem("currentLesson", currentLesson);
}

 
function nextLesson() {
  if (currentLesson < lessons.length - 1) {
    currentLesson++;
    video.src = lessons[currentLesson];
    updateProgress();
  } else {
    alert("🎉 You have reached the last lesson!");
  }
}

 
function prevLesson() {
  if (currentLesson > 0) {
    currentLesson--;
    video.src = lessons[currentLesson];
    updateProgress();
  } else {
    alert("⚠️ This is the first lesson!");
  }
}

 
function completeLesson() {
  if (completedLessons < lessons.length) {
    completedLessons++;
    updateProgress();
    alert("✔ Lesson Completed!");
  } else {
    alert("🎉 All lessons already completed!");
  }
}

 
const dashFill = document.getElementById("dashboardProgressFill");
const dashText = document.getElementById("dashboardProgressText");
const dashCompleted = document.getElementById("completedLessons");
const overallProgress = document.getElementById("overallProgress");
const totalLessons = document.getElementById("totalLessons");

if (dashFill && dashText) {
  let percent = Math.floor((completedLessons / lessons.length) * 100);

  dashFill.style.width = percent + "%";
  dashText.textContent = percent + "% Completed";

  dashCompleted.textContent = completedLessons;
  overallProgress.textContent = percent + "%";
  totalLessons.textContent = lessons.length;
}

 
function resetProgress() {
  localStorage.setItem("completedLessons", 0);
  localStorage.setItem("currentLesson", 0);
  alert("Progress Reset Successfully 🔄");
  window.location.reload();
}

updateProgress(); 