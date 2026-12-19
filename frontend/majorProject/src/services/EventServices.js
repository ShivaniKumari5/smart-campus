import axios from "axios";
import { ADDEVENT, BASEURL, DELETEEVENT, getToken, READALLEVENT, READEVENTBYID, UPDATEEVENT } from "../../endPoints";

export function addEvent(data){
    return axios.post(BASEURL+ADDEVENT,data,getToken());
}

export function updateEvent(data){
    return axios.post(BASEURL+UPDATEEVENT,data,getToken());
}
export function readAllEvent(){
    return axios.get(BASEURL+READALLEVENT,getToken());
}
export function deleteEvent(_id){
    return axios.post(BASEURL+DELETEEVENT,{_id:_id},getToken());
}
export function readEventById(_id){
    return axios.post(BASEURL+READEVENTBYID,{_id:_id},getToken());
}
