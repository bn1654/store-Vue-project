const API = 'http://lifestealer86.ru/api-shop';

export const loginRequest = (user) => {
    return new Promise((resolve, reject) => {
        fetch(`${API}/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json;charset=utf-8',
            },
            body: JSON.stringify(user),
        })
            .then((response) => {
                if (!response.ok) {
                    reject();
                    return;
                }
                return response.json();
            })
            .then((result) => {
                resolve(result.data.user_token);
            })
            .catch((error) => {
                reject(error);
            });
    });
};