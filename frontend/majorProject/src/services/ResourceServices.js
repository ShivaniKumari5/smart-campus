import axios from "axios";
import { ADDRESOURCE, BASEURL, DELETERESOURCE, getToken, READALLRESOURCE, UPDATERESOURCE } from "../../endPoints";

export function addResource(data){
    return axios.post(BASEURL+ADDRESOURCE,data)
}
export function updateResource(data){
    return axios.post(BASEURL+UPDATERESOURCE,data)
}

export function readAllResource(){
    return axios.get(BASEURL+READALLRESOURCE, null, getToken());
}
export function deleteResource(_id){
    return axios.post(BASEURL+DELETERESOURCE,{_id:_id}, getToken())
}
