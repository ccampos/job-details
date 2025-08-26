import { Injectable } from '@angular/core';
import { Job } from '../interfaces/job.interface';

@Injectable({
  providedIn: 'root'
})
export class JobsService {
  public jobs = [];

  constructor() {

  }

  async getIds(): Promise<number[]> {
    const url = 'https://hacker-news.firebaseio.com/v0/jobstories.json';
    let data;

    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }

      data = await response.json();
    } catch (error: any) {
      console.log(error);
    }
    return data;
  }

  async getJob(id: number): Promise<Job> {
    const url = `https://hacker-news.firebaseio.com/v0/item/${id}.json`;
    let data;
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }
      data = await response.json();
    } catch (error: any) {
      console.log(error.message);
    }
    return data;
  }
}
