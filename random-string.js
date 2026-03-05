import http from 'k6/http';

export const options = {
    vus : 5,
    duration: '20s'
}

export default function() {
    const credentials = {
        username: 'test_' + Date.now(),
        password: 'secret_'+ Date.now()
    }

    http.post(
        'https://quickpizza.grafana.com/test.k6.io/user/register',
        JSON.stringify(credentials),
        {
            headers: {
                'Content-Type': 'application/json'
            }
        }
    )
}