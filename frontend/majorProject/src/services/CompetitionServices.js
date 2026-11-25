import axios from "axios";
import { ADDCOMPETITION, BASEURL, DELETECOMPETITION, getToken, READALLCOMPETITION, UPDATECOMPETITION } from "../../endPoints";

export function addCompetition(data){
    return axios.post(BASEURL+ADDCOMPETITION,data,getToken());
}
export function readAllCompetition(){
    return axios.get(BASEURL+READALLCOMPETITION,null,getToken());
}
export function updateCompetition(data){
    return axios.post(BASEURL+UPDATECOMPETITION,data,getToken());
}
export function deleteCompetition(_id){
    return axios.post(BASEURL+DELETECOMPETITION,{_id:_id},getToken());
}
