export function setData(data) {
    localStorage.setItem("name", data.data.name)
    localStorage.setItem("email", data.data.email)
    localStorage.setItem("uid", data.data.uid)
    localStorage.setItem("token", data.token)
    localStorage.setItem("isLogin", true)
    localStorage.setItem("role", data.data.role)

}
//  export function getTokenValue(){
//     return localStorage.getItem("token");
// }


export function getIsLogin() {
    return localStorage.getItem("isLogin") === "true";
}
export function getRole() {
    return localStorage.getItem("role");
}

export function getUserId() {
    return localStorage.getItem("uid");
}

export function clearData() {
    localStorage.removeItem("name");
    localStorage.removeItem("email");
    localStorage.removeItem("uid");
    localStorage.removeItem("token");
    localStorage.removeItem("isLogin");
    localStorage.removeItem("role");
}