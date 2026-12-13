const courseSearch = document.getElementById("courseSearch");
const categoryFilter = document.getElementById("categoryFilter");
const courseCards = document.querySelectorAll(".course-card");

function filterCourses() {
    const searchValue = courseSearch.value.trim().toLowerCase();
    const selectedCategory = categoryFilter.value.toLowerCase();

    courseCards.forEach(card => {
        const courseName = card.querySelector("h3").textContent.toLowerCase();
        const courseCategory = card.dataset.category.toLowerCase();

        const matchesSearch = courseName.includes(searchValue);
        const matchesCategory =
            selectedCategory === "all" ||
            courseCategory === selectedCategory;

        card.style.display =
            matchesSearch && matchesCategory ? "block" : "none";
    });
}

courseSearch.addEventListener("input", filterCourses);
categoryFilter.addEventListener("change", filterCourses);
function showCourseDetails(course) {
    if (course === "web") {
        alert(
            "Complete Web Development\n" +
            "Instructor: John Smith\n" +
            "Price: $49\n" +
            "Category: Development\n" +
            "Learn HTML, CSS and JavaScript."
        );
    }
}
function enrollCourse(courseName) {
    let enrolledCourses =
        JSON.parse(localStorage.getItem("enrolledCourses")) || [];

    if (enrolledCourses.includes(courseName)) {
        alert("You are already enrolled!");
        return;
    }

    enrolledCourses.push(courseName);

    localStorage.setItem(
        "enrolledCourses",
        JSON.stringify(enrolledCourses)
    );
     displayEnrolledCourses();
    alert("Successfully Enrolled in " + courseName);
}
function displayEnrolledCourses() {
    const enrolledCourses =
        JSON.parse(localStorage.getItem("enrolledCourses")) || [];

    const enrolledList =
        document.getElementById("enrolledCoursesList");

    if (enrolledCourses.length === 0) {
        enrolledList.innerHTML = "<p>No courses enrolled yet.</p>";
        return;
    }

    enrolledList.innerHTML = "";

    enrolledCourses.forEach(function(course) {
        const courseItem = document.createElement("div");

        courseItem.className = "enrolled-course-item";
        courseItem.textContent = "📚 " + course;

        enrolledList.appendChild(courseItem);
    });
}

displayEnrolledCourses();
let lessonProgress = 0;

function completeLesson() {
    if (lessonProgress >= 100) {
        alert("All lessons completed!");
        return;
    }

    lessonProgress += 25;

    localStorage.setItem("lessonProgress", lessonProgress);

    document.getElementById("lessonProgress").textContent =
        "Progress: " + lessonProgress + "%";

    document.getElementById("progressFill").style.width =
        lessonProgress + "%";
}