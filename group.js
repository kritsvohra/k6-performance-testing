import http from 'k6/http'
import { check, sleep, group } from 'k6'

export const options = {
    thresholds: {
        http_req_duration: ['p(95)<300'],
        'group_duration{group:::Main page}': ['p(95)<300']
    }
}

export default function() {

    group('Main page', function() {
        let res = http.get("https://quickpizza.grafana.com/test.k6.io/");
        check(res, {
        'status is 200': (r)=> r.status === 200
        })

        group('Assets', function() {
            http.get('https://quickpizza.grafana.com/test.k6.io/static/css/site.css');
            http.get('chrome-extension://gidnphnamcemailggkemcgclnjeeokaa/scripts/content-script.js');
        })
     });

    group('News Page', function() {
        http.get('https://quickpizza.grafana.com/news.php');
    });
    sleep(2);
}