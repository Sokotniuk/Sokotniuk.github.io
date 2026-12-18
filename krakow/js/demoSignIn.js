// поля «автор» в формах: статья, комментарий, отзыв
const authorFieldIds = ["author", "commentAuthor", "nameElm"];

// вошедший пользователь {name, email} или null
let signedInUser = null;

// роли: guest / user / admin
// В оригинале админ определялся по входу через Google.
// В демо-версии вход через Google убран: роль выбирается кнопкой.
let userRole = "guest";
document.body.dataset.role = userRole;

// роль для routes.js и комментариев
function getUserRole() {
    return userRole;
}

// определяем роль
// если изменилась — перерисовываем страницу
function updateRole() {
    const newRole = signedInUser ? signedInUser.role : "guest";

    document.body.dataset.role = newRole;
    document.getElementById("userRole").textContent =
        newRole === "admin" ? "administrátor" : "používateľ";

    if (newRole !== userRole) {
        userRole = newRole;
        if (window.router) {
            window.router.doRouting();
        }
    }
}

function getSignedInUserName() {
    return signedInUser ? signedInUser.name : "";
}

// подставляет имя в поля автора
function fillAuthorFields() {
    const userName = getSignedInUserName();

    authorFieldIds.forEach(id => {
        const fieldElm = document.getElementById(id);
        if (!fieldElm) {
            return;
        }
        if (userName) {
            fieldElm.value = userName;
        } else if (fieldElm.dataset.filledBySignIn) {

            fieldElm.value = "";
        }
        fieldElm.dataset.filledBySignIn = userName ? "true" : "";
    });
}

// показывает кнопку входа или «Ste prihlásený ako…»
function updateSignIn() {
    if (signedInUser) {
        document.getElementById("SignInButton").classList.add("hiddenElm");
        document.getElementById("SignedIn").classList.remove("hiddenElm");
        document.getElementById("userName").textContent = signedInUser.name;
    } else {
        document.getElementById("SignInButton").classList.remove("hiddenElm");
        document.getElementById("SignedIn").classList.add("hiddenElm");
    }
    fillAuthorFields();
    updateRole();
}

// демо-вход: autor (admin) или čitateľ (user)
function demoSignIn(role) {
    signedInUser = role === "admin"
        ? { name: "Nikita Sokotniuk", role: "admin" }
        : { name: "Čitateľ", role: "user" };
    try {
        sessionStorage.demoUser = JSON.stringify(signedInUser);
    } catch (e) {

    }
    updateSignIn();
}

// выход: забываем пользователя
function signOut() {
    signedInUser = null;
    try {
        sessionStorage.removeItem("demoUser");
    } catch (e) {

    }
    updateSignIn();
}

// сброс демо: статьи и отзывы как при первом открытии
function resetDemo() {
    if (window.confirm("Obnoviť pôvodné články a vymazať vaše zmeny?")) {
        window.resetDemoDb();
        window.location.hash = "#welcome";
        window.location.reload();
    }
}

// старт: восстанавливаем вход до закрытия вкладки
try {
    if (sessionStorage.demoUser) {
        signedInUser = JSON.parse(sessionStorage.demoUser);
    }
} catch (e) {
    signedInUser = null;
}
updateSignIn();

// формы вставляет роутер позже
// поэтому подставляем имя при каждом изменении
new MutationObserver(fillAuthorFields).observe(
    document.getElementById("router-view"),
    { childList: true, subtree: true }
);

