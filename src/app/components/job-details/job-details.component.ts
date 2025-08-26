import { Component, OnInit } from '@angular/core';
import { JobsService } from '../../services/jobs.service';
import { Job } from '../../interfaces/job.interface';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-job-details',
  imports: [DatePipe],
  templateUrl: './job-details.component.html',
  styleUrl: './job-details.component.scss'
})
export class JobDetailsComponent implements OnInit {
  ids: number[] | void = [];
  jobs: Job[] = [];
  lastIndexLoaded: number = 6;
  constructor(private readonly jobsService: JobsService) {}

  ngOnInit(): void {
    this.lastIndexLoaded = 0;
    this.getJobDetails();
  }

  clickHandler(): void {
    this.getJobDetails();
  }

  async getJobDetails(): Promise<Object> {
    const nextRightLimit = this.lastIndexLoaded + 6;
    const ids = await this.jobsService.getIds();

    console.log('**** ids', ids);
    let promises = ids.map(async (id) => {
      return this.jobsService.getJob(id);
    });

    let slicedPromises = promises.slice(0, this.lastIndexLoaded + 6);
    this.lastIndexLoaded = nextRightLimit;

    this.jobs = (await Promise.all(slicedPromises)).map(job => ({
      ...job,
      postedAt: job && job.time ? Number(job?.time) * 1000 : null
    }));
    console.log('***** this.jobs', this.jobs);

    return ids;
  }
}
