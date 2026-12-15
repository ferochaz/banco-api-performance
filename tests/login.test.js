import http from 'k6/http'
import { sleep, check } from 'k6'


export const options = {
  iterations: 50,
  thresholds:{
    http_req_duration: ['p(90)<10','max<2'],
    http_req_failed:['rate<0.01']
  }
}

export default function () {
  const url = 'http://localhost:3000/login';
  const payload = JSON.stringify({
    username: 'julio.lima',
    senha: '123456',
  })


 const params = {
    headers: {
      'Content-Type': 'application/json',
    },
  }

   const resposta= http.post(url, payload, params)

    check(resposta, {
    'validar que o status é 200': (r) => r.status === 200,
    'validar que é o token string': (r)=>typeof(r.json().token)=='string'
  })

   sleep(1)
}