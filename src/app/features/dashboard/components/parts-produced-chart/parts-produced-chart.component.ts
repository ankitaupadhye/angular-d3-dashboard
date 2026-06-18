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
  selector: 'app-parts-produced-chart',

  templateUrl: './parts-produced-chart.component.html',

  styleUrls: ['./parts-produced-chart.component.scss'],
})
export class PartsProducedChartComponent implements OnInit, OnDestroy {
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
        this.renderChart(state.producedPartsHistory);
      });
  }

  private renderChart(data: number[]): void {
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

      .domain([0, d3.max(data) || 100])

      .nice()

      .range([height - margin.bottom, margin.top]);

    /**
     * Grid Lines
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
     * Line Generator
     */
    const line = d3
      .line<number>()

      .curve(d3.curveMonotoneX)

      .x((_, i) => x(i))

      .y((d) => y(d));

    /**
     * Line
     */
    svg
      .append('path')

      .datum(data)

      .attr('fill', 'none')

      .attr('stroke', '#43a047')

      .attr('stroke-width', 3)

      .attr('d', line);

    /**
     * Data Points
     */
    svg
      .selectAll('circle')

      .data(data)

      .enter()

      .append('circle')

      .attr('cx', (_, i) => x(i))

      .attr('cy', (d) => y(d))

      .attr('r', 5)

      .attr('fill', '#43a047')

      .on('mouseover', (event, value) => {
        tooltip

          .style('opacity', 1)

          .html(
            `
              <strong>
                Produced Parts:
              </strong>
              ${value}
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
