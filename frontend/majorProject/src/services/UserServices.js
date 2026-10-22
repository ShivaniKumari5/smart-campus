import axios from "axios";
import { BASEURL, LOGIN } from "../../endPoints";

export function login(data){
    return axios.post(BASEURL+LOGIN,data);
}