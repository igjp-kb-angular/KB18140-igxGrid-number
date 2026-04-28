import { Component, signal } from '@angular/core';
import { IGX_GRID_DIRECTIVES } from '@infragistics/igniteui-angular/grids/grid';

export interface Employee {
  id: number;
  name: string;
  department: string;
  position: string;
  salary: number;
  hireDate: Date;
  active: boolean;
}

@Component({
  selector: 'app-root',
  imports: [IGX_GRID_DIRECTIVES],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected employees = signal<Employee[]>([
    { id: 1, name: '山田 太郎', department: '開発', position: 'シニアエンジニア', salary: 750000, hireDate: new Date('2018-04-01'), active: true },
    { id: 2, name: '鈴木 花子', department: '営業', position: 'マネージャー', salary: 820000, hireDate: new Date('2016-07-15'), active: true },
    { id: 3, name: '田中 次郎', department: '開発', position: 'エンジニア', salary: 620000, hireDate: new Date('2020-10-01'), active: true },
    { id: 4, name: '佐藤 美咲', department: '人事', position: 'スペシャリスト', salary: 580000, hireDate: new Date('2019-01-20'), active: false },
    { id: 5, name: '高橋 健一', department: '開発', position: 'リードエンジニア', salary: 900000, hireDate: new Date('2015-03-10'), active: true },
    { id: 6, name: '伊藤 さくら', department: '営業', position: 'セールス', salary: 550000, hireDate: new Date('2021-06-01'), active: true },
    { id: 7, name: '渡辺 剛', department: 'マーケティング', position: 'マネージャー', salary: 780000, hireDate: new Date('2017-09-05'), active: false },
    { id: 8, name: '小林 あかり', department: '開発', position: 'エンジニア', salary: 640000, hireDate: new Date('2022-04-01'), active: true },
  ]);
}
