import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { GlobalLoader } from '@core/component/global-loader/global-loader';
import { NotificationOutlet } from '@core/component/notification/notification-outlet';

@Component({

  imports: [RouterOutlet, GlobalLoader,NotificationOutlet],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {}
