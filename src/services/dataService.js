function getSession() {
    const token = JSON.parse(sessionStorage.getItem("token"));
    const cbid = JSON.parse(sessionStorage.getItem("cbid"));

    return { token, cbid };
}

export async function getUser() {
    const { token, cbid } = getSession();

    const options = {
        method: "GET",
        headers: { "content-type": "application/json", Authorization: `Bearer ${token}` }
    };

    const response = await fetch(`${process.env.REACT_APP_HOST}/600/users/${cbid}`, options);
    if (!response.ok) {
        throw { message: response.statusText, statusCode: response.status }
    }
    const data = await response.json();
    return data
}

export async function getUserOrders() {
    const { token, cbid } = getSession();

    const options = {
        method: "GET",
        headers: { "content-type": "application/json", Authorization: `Bearer ${token}` }
    };

    const response = await fetch(`${process.env.REACT_APP_HOST}/660/orders?user.id=${cbid}`, options);
    if (!response.ok) {
        throw { message: response.statusText, statusCode: response.status }
    }
    const data = await response.json();
    return data
}

export async function createOrder(cartList, cartTotal, user) {
    const order = {
        cartList: cartList,
        amountPaid: cartTotal,
        quantity: cartList.length,
        user: {
            name: user.name,
            email: user.email,
            id: user.id
        }
    };

    const { token } = getSession();
    const orderSubmitOptions = {
        method: "POST",
        headers: { "content-type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify(order)
    };

    const response = await fetch(`${process.env.REACT_APP_HOST}/660/orders`, orderSubmitOptions);
    if (!response.ok) {
        throw { message: response.statusText, statusCode: response.status }
    }
    const data = await response.json();
    return data;
}