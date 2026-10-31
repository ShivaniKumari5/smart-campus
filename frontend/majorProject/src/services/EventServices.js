import axios from "axios";
import { ADDEVENT, BASEURL, DELETEEVENT, READALLEVENT, UPDATEEVENT } from "../../endPoints";

export function addEvent(data){
    return axios.post(BASEURL+ADDEVENT,data);
}

export function updateEvent(data){
    return axios.post(BASEURL+UPDATEEVENT,data);
}
export function readAllEvent(){
    return axios.get(BASEURL+READALLEVENT);
}
export function deleteEvent(_id){
    return axios.post(BASEURL+DELETEEVENT,{_id:_id});
}
