import http from 'k6/http';
import {sleep} from 'k6'

export const options = {
    vus: 1,
    duration: '2s'
}

console.log('--------init stage--------');

export function setup(){
    console.log('----setup stage------');
    sleep(10)
    const data = { foo: 'bar'};
    return data;
}

export default function(data){
    console.log('-----vu stage--------');
    console.log(data);
    sleep(1);
}

export function teardown(data){
    console.log('------Teardown stage--------');
    console.log(data)
}