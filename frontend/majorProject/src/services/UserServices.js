import axios from "axios";
import { BASEURL, LOGIN, REGISTER } from "../../endPoints";

export function login(data){
    return axios.post(BASEURL+LOGIN,data);
}
export function register(data){
    return axios.post(BASEURL+REGISTER,data);
}