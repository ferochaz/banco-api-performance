import http from 'k6/http'
import { pegarBaseUrl } from '../utils/variaveis.js'

const postLogin = JSON.parse(open('../tests/fixtures/postLogin.json'));

export function obterToken() {

    const url =pegarBaseUrl()+'/login';
    const payload = JSON.stringify(postLogin)


    const params = {
        headers: {
            'Content-Type': 'application/json',
        },
    }

    const resposta = http.post(url, payload, params)

    return resposta.json('token')
}