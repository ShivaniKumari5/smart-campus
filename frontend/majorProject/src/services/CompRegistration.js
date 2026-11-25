import axios from "axios";
import {ADDCOMPREGISTRATION, BASEURL, DELETEREGISTRATION, getToken,  READALLCOMPREGISTRATION,  UPDATEREGISTRATION } from "../../endPoints";

export function addCompReg(data){
    return axios.post(BASEURL+ADDCOMPREGISTRATION,data,getToken());
}
export function readAllReg(){
    return axios.get(BASEURL+READALLCOMPREGISTRATION,null,getToken());
}
export function updateReg(data){
    return axios.post(BASEURL+UPDATEREGISTRATION,data,getToken());
}
export function deleteReg(_id){
    return axios.post(BASEURL+DELETEREGISTRATION,{_id:_id},getToken());
}
