import axios from "axios";
import { ADDNOTICE, BASEURL, DELETENOTICE, READALLNOTICE, UPDATENOTICE } from "../../endPoints";

export function addNotice(data){
   return axios.post(BASEURL+ADDNOTICE,data);
}
export function readAllNotice(){
    return axios.get(BASEURL+READALLNOTICE);
}
export function updateNotice(data){
    return axios.post(BASEURL+UPDATENOTICE,data)
}
export function deleteNotice(_id){
    return axios.post(BASEURL+DELETENOTICE,{_id:_id})
}