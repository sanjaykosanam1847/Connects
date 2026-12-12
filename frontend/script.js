
const API_URL = "http://localhost:5000/api/placements";

const experienceList = document.getElementById("experience-list");
const statusMessage = document.getElementById("status");

const detailsSection = document.getElementById("experience-details");
const detailsContent = document.getElementById("details-content");

const backButton = document.getElementById("back-button");

// Get all placement experiences
async function getExperiences() {

    try {
        statusMessage.textContent = "Loading experiences...";

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to fetch experiences");
        }

        const data = await response.json();

        displayExperiences(data.experiences);

    } catch (error) {

        statusMessage.textContent =
            "Error loading experiences. Please check your backend.";

        console.error(error);
    }
}


// Display all experiences as cards
function displayExperiences(experiences) {

    experienceList.innerHTML = "";

    detailsSection.classList.add("hidden");
    experienceList.classList.remove("hidden");

    if (!experiences || experiences.length === 0) {
        statusMessage.textContent = "No placement experiences available yet.";
        return;
    }

    statusMessage.textContent =
        `${experiences.length} placement experiences found.`;

    experiences.forEach((item) => {

        const card = document.createElement("div");
        card.className = "experience-card";

        const company = document.createElement("h3");
        company.textContent = item.companyName;

        const role = document.createElement("p");
        role.textContent = `Role: ${item.jobRole}`;

        const packageInfo = document.createElement("p");
        packageInfo.textContent =
            `Package: ${item.package ?? "Not specified"} LPA`;

        const year = document.createElement("p");
        year.textContent = `Year: ${item.placementYear}`;

        const student = document.createElement("p");
        student.textContent =
            `Posted by: ${item.student?.name || "Student"}`;

        const button = document.createElement("button");
        button.className = "view-btn";
        button.textContent = "View Experience";

        button.addEventListener("click", () => {
            getExperienceById(item._id);
        });

        card.append(
            company,
            role,
            packageInfo,
            year,
            student,
            button
        );

        experienceList.appendChild(card);
    });
}


// Get one placement experience using its ID
async function getExperienceById(id) {

    try {

        const response = await fetch(`${API_URL}/${encodeURIComponent(id)}`);

        if (!response.ok) {
            throw new Error("Unable to fetch this experience");
        }

        const data = await response.json();

        displaySingleExperience(data.experience);

    } catch (error) {

        alert("Unable to load this placement experience.");
        console.error(error);
    }
}


// Display individual experience
function displaySingleExperience(item) {

    experienceList.classList.add("hidden");
    detailsSection.classList.remove("hidden");

    detailsContent.replaceChildren();

    const heading = document.createElement("h2");
    heading.textContent = `${item.companyName} - ${item.jobRole}`;

    const student = document.createElement("p");
    student.textContent =
        `Student: ${item.student?.name || "Student"}`;

    const college = document.createElement("p");
    college.textContent =
        `College: ${item.student?.college || "Not specified"}`;

    const packageInfo = document.createElement("p");
    packageInfo.textContent =
        `Package: ${item.package ?? "Not specified"} LPA`;

    const year = document.createElement("p");
    year.textContent = `Placement Year: ${item.placementYear}`;

    const experienceHeading = document.createElement("h3");
    experienceHeading.textContent = "Interview Experience";

    const experienceText = document.createElement("p");
    experienceText.textContent = item.experience;

    detailsContent.append(
        heading,
        student,
        college,
        packageInfo,
        year,
        experienceHeading,
        experienceText
    );

    statusMessage.textContent = "";
}


// Back to all experiences
backButton.addEventListener("click", () => {

    detailsSection.classList.add("hidden");
    experienceList.classList.remove("hidden");

    statusMessage.textContent = "";
});


// Load experiences when page opens
getExperiences();

// Placement experience submission

const experienceForm = document.getElementById("experience-form");
const formMessage = document.getElementById("form-message");

experienceForm.addEventListener("submit", async (event) => {

    // Prevent the page from refreshing
    event.preventDefault();

    // Get the JWT token saved after login
    const token = localStorage.getItem("token");

    // Check whether the student is logged in
    if (!token) {
        formMessage.textContent = "Please login before posting.";
        return;
    }

    // Collect form values
    const experienceData = {
        companyName: document.getElementById("companyName").value,
        jobRole: document.getElementById("jobRole").value,
        package: Number(document.getElementById("package").value),
        placementYear: Number(document.getElementById("placementYear").value),
        experience: document.getElementById("experience").value
    };

    try {

        const response = await fetch(API_URL, {

            method: "POST",

            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },

            body: JSON.stringify(experienceData)

        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Failed to post experience");
        }

        formMessage.textContent = "Experience posted successfully!";

        experienceForm.reset();

        // Refresh the placement experience list
        getExperiences();

    } catch (error) {

        formMessage.textContent = error.message;

        console.error(error);
    }

});

