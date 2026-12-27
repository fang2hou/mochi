import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
} from "../registry/ui/breadcrumb";
import type { Cases } from "./case";

export const records: Cases = {
  breadcrumb: {
    mochi: ({ turn }) => (
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="#home">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbItem>
            <BreadcrumbLink href="#settings">Settings</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbItem>
            <BreadcrumbPage>Room {turn}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    ),
    bare: ({ turn }) => (
      <nav aria-label="Breadcrumb">
        <ol>
          <li>
            <a href="#home">Home</a>
          </li>
          <li>
            <a href="#settings">Settings</a>
          </li>
          <li>
            <span aria-current="page">Room {turn}</span>
          </li>
        </ol>
      </nav>
    ),
    act: "hover",
    target: "a",
  },
};
