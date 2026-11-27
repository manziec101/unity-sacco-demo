
// DEMONSTRATION DATA STORAGE

let members = JSON.parse(
    localStorage.getItem("saccoMembers")
) || [];

let currentMember = null;

// SAVE MEMBERS
function saveMembers() {
    localStorage.setItem(
        "saccoMembers",
        JSON.stringify(members)
    );
}

// CHANGE WEBSITE PAGES
function showPage(pageId) {

    if (pageId === "admin") {
        loadAdmin();
    }

    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    document.getElementById(pageId)
        .classList.add("active");
}

// MEMBER REGISTRATION
document.getElementById("registerForm")
.addEventListener("submit", function(e) {

    e.preventDefault();

    const name =
        document.getElementById("regName").value;

    const email =
        document.getElementById("regEmail").value;

    const password =
        document.getElementById("regPassword").value;

    const existing = members.find(
        member => member.email === email
    );

    if (existing) {
        alert("This email is already registered!");
        return;
    }

    const member = {
        id: "SACCO" + Date.now(),
        name: name,
        email: email,
        password: password,
        phone: "",
        dob: "",
        gender: "",
        marital: "",
        address: ""
    };

    members.push(member);

    saveMembers();

    alert("Registration successful! Please login.");

    this.reset();

    showPage("login");
});

// MEMBER LOGIN
document.getElementById("loginForm")
.addEventListener("submit", function(e) {

    e.preventDefault();

    const email =
        document.getElementById("loginEmail").value;

    const password =
        document.getElementById("loginPassword").value;

    const member = members.find(
        m => m.email === email &&
             m.password === password
    );

    if (!member) {
        document.getElementById("loginMessage")
            .textContent =
            "Incorrect email or password.";

        return;
    }

    currentMember = member;

    document.getElementById("memberWelcome")
        .textContent = "Welcome, " + member.name;

    loadProfile();

    showPage("dashboard");
});

// LOAD MEMBER INFORMATION
function loadProfile() {

    if (!currentMember) return;

    document.getElementById("fullName").value =
        currentMember.name;

    document.getElementById("phone").value =
        currentMember.phone || "";

    document.getElementById("dob").value =
        currentMember.dob || "";

    document.getElementById("gender").value =
        currentMember.gender || "";

    document.getElementById("marital").value =
        currentMember.marital || "";

    document.getElementById("address").value =
        currentMember.address || "";
}

// SAVE MEMBER INFORMATION
document.getElementById("profileForm")
.addEventListener("submit", function(e) {

    e.preventDefault();

    if (!currentMember) return;

    currentMember.name =
        document.getElementById("fullName").value;

    currentMember.phone =
        document.getElementById("phone").value;

    currentMember.dob =
        document.getElementById("dob").value;

    currentMember.gender =
        document.getElementById("gender").value;

    currentMember.marital =
        document.getElementById("marital").value;

    currentMember.address =
        document.getElementById("address").value;

    saveMembers();

    document.getElementById("memberWelcome")
        .textContent =
        "Welcome, " + currentMember.name;

    document.getElementById("saveMessage")
        .textContent =
        "Information saved successfully!";

});

// LOGOUT
function logout() {

    currentMember = null;

    document.getElementById("loginForm").reset();

    showPage("home");

    alert("You have logged out successfully.");
}

// ADMIN DASHBOARD
function loadAdmin() {

    document.getElementById("totalMembers")
        .textContent = members.length;

    const memberList =
        document.getElementById("memberList");

    memberList.innerHTML = "";

    if (members.length === 0) {
        memberList.textContent =
            "No members registered yet.";

        return;
    }

    members.forEach(member => {

        const record = document.createElement("div");

        record.className = "member-record";

        const title = document.createElement("h3");
        title.textContent = member.name;

        const email = document.createElement("p");
        email.textContent = "Email: " + member.email;

        const id = document.createElement("p");
        id.textContent = "Member ID: " + member.id;

        const gender = document.createElement("p");
        gender.textContent =
            "Gender: " + (member.gender || "Not provided");

        const marital = document.createElement("p");
        marital.textContent =
            "Marital Status: " +
            (member.marital || "Not provided");

        record.append(title, email, id, gender, marital);

        memberList.appendChild(record);
    });
}

// INITIAL PAGE
showPage("home");
