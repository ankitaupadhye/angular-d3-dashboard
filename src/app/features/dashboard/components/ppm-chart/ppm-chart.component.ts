import * as d3 from 'd3';

import { DashboardFacade } from '../../services/dashboard-facade.service';

import { Subject } from 'rxjs';

import { takeUntil } from 'rxjs/operators';
import {
  Component,
  ElementRef,
  OnDestroy,
  OnInit,
  ViewChild,
} from '@angular/core';

@Component({
  selector: 'app-ppm-chart',

  templateUrl: './ppm-chart.component.html',

  styleUrls: ['./ppm-chart.component.scss'],
})
export class PpmChartComponent implements OnInit, OnDestroy {
  @ViewChild('chart', { static: true })
  chartRef!: ElementRef<HTMLDivElement>;

  private readonly destroy$ = new Subject<void>();

  constructor(private readonly facade: DashboardFacade) {}
  ngOnDestroy(): void {
    this.destroy$.next();

    this.destroy$.complete();
  }

  ngOnInit(): void {
    this.facade.state$

      .pipe(takeUntil(this.destroy$))

      .subscribe((state) => {
        this.renderChart(state.ppmHistory);
      });
  }

  private renderChart(data: any[]): void {
    d3.select(this.chartRef.nativeElement).selectAll('*').remove();

    if (!data.length) {
      return;
    }

    const margin = {
      top: 20,
      right: 20,
      bottom: 40,
      left: 60,
    };

    const width = this.chartRef.nativeElement.clientWidth || 750;
    const height = 320;

    const svg = d3
      .select(this.chartRef.nativeElement)

      .append('svg')

      .attr('viewBox', `0 0 ${width} ${height}`)

      .style('width', '100%')

      .style('height', 'auto');

    const x = d3
      .scaleLinear()

      .domain([0, data.length - 1])

      .range([margin.left, width - margin.right]);

    const y = d3
      .scaleLinear()

      .domain([0, d3.max(data, (d) => d.partsPerMinute) || 100])

      .nice()

      .range([height - margin.bottom, margin.top]);

    /**
     * Grid lines
     */
    svg
      .append('g')

      .attr('transform', `translate(${margin.left},0)`)

      .call(
        d3
          .axisLeft(y)

          .tickSize(-(width - margin.left - margin.right))

          .tickFormat(() => ''),
      )

      .attr('class', 'grid');

    /**
     * X Axis
     */
    svg
      .append('g')

      .attr('transform', `translate(0,${height - margin.bottom})`)

      .call(d3.axisBottom(x));

    /**
     * Y Axis
     */
    svg
      .append('g')

      .attr('transform', `translate(${margin.left},0)`)

      .call(d3.axisLeft(y));

    /**
     * Tooltip
     */
    const tooltip = d3
      .select(this.chartRef.nativeElement)

      .append('div')

      .attr('class', 'chart-tooltip')

      .style('opacity', 0);

    /**
     * Line generator
     */
    const line = d3
      .line<any>()

      .curve(d3.curveMonotoneX)

      .x((d, i) => x(i))

      .y((d) => y(d.partsPerMinute));

    /**
     * Line
     */
    svg
      .append('path')

      .datum(data)

      .attr('fill', 'none')

      .attr('stroke', '#1976d2')

      .attr('stroke-width', 3)

      .attr('d', line);

    /**
     * Points
     */
    svg
      .selectAll('circle')

      .data(data)

      .enter()

      .append('circle')

      .attr('cx', (d, i) => x(i))

      .attr('cy', (d) => y(d.partsPerMinute))

      .attr('r', 5)

      .attr('fill', '#1976d2')

      .on('mouseover', (event, d: any) => {
        tooltip

          .style('opacity', 1)

          .html(
            `
              <strong>
                PPM:
              </strong>
              ${Math.round(d.partsPerMinute)}
            `,
          )

          .style('left', `${event.offsetX + 15}px`)

          .style('top', `${event.offsetY}px`);
      })

      .on('mouseout', () => {
        tooltip.style('opacity', 0);
      });
  }
}
