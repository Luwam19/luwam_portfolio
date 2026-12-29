export const projects = [
  {
    architecture:
      "A range check needs one cell. Duplicate detection needs the entire batch. I used inline feedback in AG Grid so reviewers could correct individual entries while keeping the rest of the import intact.",
    slug: "financial-imports",
    title: "Financial data imports",
    lead: "I built Excel paste and bulk import features that flag duplicates and out-of-range values before submission.",
    challenge:
      "A pasted spreadsheet can contain both repeated entries and values outside the allowed range. Waiting until submission to surface errors makes it harder to find the original cell.",
    solution:
      "I built a bulk import workflow with validation inside the editable grid.",
    outcome:
      "Users can keep the spreadsheet workflow they know and fix mistakes without starting the import again.",
    steps: [
      "Paste a range of cells from Excel into the grid.",
      "Check for duplicates and invalid values during entry.",
      "Correct flagged entries in place before submitting the financial data.",
    ],
    tags: ["AG Grid 36", "Angular", "TypeScript", "Excel"],
  },
  {
    architecture:
      "The request is the common context for benefits and approvals. I combined REST responses with RxJS so reviewers could compare year-to-date results with the forecast without reopening the request.",
    slug: "benefits-tracking",
    title: "Benefits tracking",
    lead: "I brought projected benefits, actual results and approval status into the investment request so reviewers could compare them in one place.",
    challenge:
      "A projected benefit only tells part of the story. Reviewers also need the year-to-date result and the approval status for the same request.",
    solution:
      "I combined REST responses with RxJS and brought the related records into the investment request.",
    outcome:
      "Reviewers can follow the request from forecast to realized benefit without moving between separate views.",
    steps: [
      "Open a request and review the projected benefit.",
      "Compare that projection with realized benefits for the year to date.",
      "Edit a record and check its approval status from the same screen.",
    ],
    tags: ["Angular", "RxJS", "REST APIs", "TypeScript"],
  },
  {
    architecture:
      "I used Angular Reactive Forms to validate related fields together. A change to an approval response determines whether the comment is required, while date validation depends on both ends of the range.",
    slug: "approval-workflows",
    title: "Approval workflows",
    lead: "I built multi-step forms that check date ranges and ask for supporting comments when an approval response requires them.",
    challenge:
      "Whether a reviewer needs to explain a decision depends on the response they select. Dates also need to make sense together.",
    solution:
      "I built multi-step forms with custom validators for related fields.",
    outcome:
      "Reviewers can see what information is missing and who last updated each stage.",
    steps: [
      "Check that the end date follows the permitted date range.",
      "Evaluate the selected approval response and require a comment when needed.",
      "Show the status of each timeline stage with an icon and identify the reviewer in a tooltip.",
    ],
    tags: ["Reactive Forms", "Angular", "TypeScript"],
  },
  {
    architecture:
      "I put shared headers, themes and grids in an Nx library. Sharing those components reduces duplicate fixes, but changes to a shared grid need to work in both applications.",
    slug: "shared-components",
    title: "Shared UI components",
    lead: "I designed reusable grids, headers, themes and Angular services for two applications in one Nx workspace.",
    challenge:
      "Two micro-frontends needed the same headers, grids and visual themes. A framework upgrade also affected how those components rendered.",
    solution:
      "I designed reusable components and services in an Nx monorepo and helped modernize the applications.",
    outcome:
      "Both applications use the same UI building blocks. Teams can maintain common behavior in a shared library.",
    steps: [
      "Share grids, headers and themes across both applications.",
      "Resolve strict template errors when moving from Angular 19 to 21.",
      "Correct header alignment and theme issues after upgrading AG Grid from 31 to 36.",
    ],
    tags: ["Nx", "Angular 21", "AG Grid 36", "CSS3", "Signals"],
  },
];
