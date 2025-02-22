import { Component, OnInit } from '@angular/core';
import { ApiResponseModel } from '@model/base/api-response.model';
import { EntityModel } from '@model/company-data/entity.model';
import { EntityService } from '@service/entity.service';
import { EntityTableColumns } from '../../config/entity.config';

@Component({
  selector: 'app-entity',
  templateUrl: './entity.component.html',
  styleUrl: './entity.component.scss',
})
export class EntityComponent implements OnInit {
  data: EntityModel[] = [];
  columns = EntityTableColumns;
  selectedRow?: EntityModel;

  constructor(private entityService: EntityService) {}

  ngOnInit(): void {
    this.loadData();
  }

  onAdd() {}

  onEdit() {}

  onDelete() {}

  private loadData() {
    this.entityService.list().subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.data = res.data;
      }
    });
  }
}
