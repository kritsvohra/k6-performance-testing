import http from 'k6/http';
import { check } from 'k6';
import { sleep } from 'k6';
import exec from 'k6/execution'

export const options = {
    vus: 10,
    duration: '10s',
    thresholds: {
        http_req_duration : ['p(90)<300'],
        http_req_duration : ['max<2000'],
        http_req_failed: ['rate<0.01'],
        http_reqs: ['count>20'],
        http_reqs: ['rate>3'],
        vus: ['value>9'],
        checks: ['rate>=0.98']
    }
}

export default function() {
    const response = http.get('https://quickpizza.grafana.com/test.k6.io/');
    console.log(exec.scenario.iterationInTest)
    console.log(response.status);
    console.log(response.body);
    // check(true, {
    //     'true is true': (value) => value === true
    // });
    check(response, {
        'status is 200': (res) => res.status === 200,
        'page is start page': (res) => res.body.includes('This is a replacement of the service previously found at') === true
    });
    sleep(2);
}