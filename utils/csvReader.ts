import fs from 'fs';
import path from 'path';
import {parse} from 'csv-parse/sync';

export interface LoginUser{
    type:string;
    username:string;
    password:string;
}
export function readLoginData():LoginUser[]{
    const filePath=path.resolve(__dirname,'../test-data/loginData.csv');
    const fileContent=fs.readFileSync(filePath,'utf-8');
    const user=parse(fileContent,{
        columns:true,
        skip_empty_lines:true,
        trim:true
    })as LoginUser[];
     // Remove rows where username or password is empty
    return user.filter(user =>user.username.trim() !== '' && user.password.trim() !== ''
    );

}