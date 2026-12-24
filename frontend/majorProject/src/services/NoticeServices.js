import axios from "axios";
import { ADDNOTICE, BASEURL, DELETENOTICE, READALLNOTICE, READNOTICEBYID, UPDATENOTICE, getToken } from "../../endPoints";

export function addNotice(data){
   return axios.post(BASEURL+ADDNOTICE,data,getToken());
}
export function readAllNotice(){
    return axios.get(BASEURL+READALLNOTICE,getToken());
}
export function updateNotice(data){
    return axios.post(BASEURL+UPDATENOTICE,data,getToken())
}
export function deleteNotice(_id){
    return axios.post(BASEURL+DELETENOTICE,{_id:_id},getToken())
}
export function readNoticeById(_id){
    return axios.post(BASEURL+READNOTICEBYID,{_id:_id},getToken());
}
