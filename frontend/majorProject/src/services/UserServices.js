import axios from "axios";
import { ADDUSER, BASEURL, DELETEUSER, getToken, LOGIN, READALLUSER, READUSERBYID, REGISTER, UPDATEUSER } from "../../endPoints";

export function login(data){
    return axios.post(BASEURL+LOGIN,data);
}
export function register(data){
    return axios.post(BASEURL+REGISTER,data);
}
export function addUser(data){
    return axios.post(BASEURL+ADDUSER,data,getToken());
}
export function readAllUser(){
    return axios.get(BASEURL+ READALLUSER,getToken());
}
export function deleteUser(_id){
    return axios.post(BASEURL+DELETEUSER,{_id:_id},getToken());
}
export function readUserById(_id){
    return axios.post(BASEURL+READUSERBYID,{_id:_id},getToken());
}
export function updateUser(data){
    return axios.post(BASEURL+UPDATEUSER,data,getToken());
}
