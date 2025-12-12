import { Routes } from '@angular/router';

import { resolveUserTasks } from '../tasks/tasks.component';
import { NewTaskComponent, canLeaveEditPage } from '../tasks/new-task/new-task.component';
import { TaskComponent } from '../tasks/task/task.component';
import { TasksService } from '../tasks/tasks.service';

export const routes: Routes = [
  {
    path: '',
    providers: [TasksService],
    children: [
      {
        path: '',
        redirectTo: 'tasks',
        pathMatch: 'full',
      },
      {
        path: 'tasks', // <your-domain>/users/<uid>/tasks
        component: TaskComponent,
    // //loadCpn want promise but diff from imp returned promise..
    //     loadComponent:() => import(
    //       '../tasks/tasks.component'
    //     )
    // //then is now regularway ofhandlindpromises wo async await..
    //     .then(mdlFile => mdlFile.TasksComponent),
        runGuardsAndResolvers: 'always',
        resolve: {
          userTasks: resolveUserTasks,
        },
      },
      {
        path: 'tasks/new',
        component: NewTaskComponent,
        canDeactivate: [canLeaveEditPage]
      }
    ]
  }
  
];
