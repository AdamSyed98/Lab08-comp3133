import { Component, OnInit } from '@angular/core';
import { SpacexService } from '../spacex.service';
import { Mission } from 'src/app/models/mission.model';

@Component({
  selector: 'app-missionlist',
  templateUrl: './missionlist.component.html',
  styleUrls: ['./missionlist.component.css']
})
export class MissionlistComponent implements OnInit {
  missions: Mission[] = [];

  constructor(private spacexService: SpacexService) {}

  ngOnInit(): void {
    this.getAllMissions();
  }

  getAllMissions(): void {
    this.spacexService.getAllMissions().subscribe((data) => {
      this.missions = data;
    });
  }

  onYearSelected(year: string): void {
    if (year) {
      this.spacexService.getMissionsByYear(year).subscribe((data) => {
        this.missions = data;
      });
    } else {
      this.getAllMissions();
    }
  }
}

