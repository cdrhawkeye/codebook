function completeLogin(data) {
    sessionStorage.setItem("token", JSON.stringify(data.accessToken));
    sessionStorage.setItem("cbid", JSON.stringify(data.user.id));
    sessionStorage.setItem("email", JSON.stringify(data.user.email));
}

export async function login(loginInfo) {
    const requestOptions = {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(loginInfo)
    };

    const response = await fetch(`${process.env.REACT_APP_HOST}/login`, requestOptions);
    if (!response.ok) {
        throw { message: response.statusText, statusCode: response.status }
    }

    const data = await response.json();
    if (data.accessToken) {
        completeLogin(data);
    }
    return data;
}

export async function register(authDetail) {
    const requestOptions = {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(authDetail)
    };

    const response = await fetch(`${process.env.REACT_APP_HOST}/register`, requestOptions);
    if (!response.ok) {
        throw { message: response.statusText, statusCode: response.status }
    }

    const data = await response.json();

    if (data.accessToken) {
        completeLogin(data);
    }
    return data;
}

export function logout() {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("cbid");
    sessionStorage.removeItem("email");
}