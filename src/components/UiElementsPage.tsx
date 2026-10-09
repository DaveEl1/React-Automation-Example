import { AccordionElement } from './ui-elements/AccordionElement';
import { ClickCounterButton } from './ui-elements/ClickCounterButton';
import { DataTableElement } from './ui-elements/DataTableElement';
import { DateInputElement } from './ui-elements/DateInputElement';
import { FileUploadElement } from './ui-elements/FileUploadElement';
import { ModalDialogElement } from './ui-elements/ModalDialogElement';
import { MultiCheckboxesElement } from './ui-elements/MultiCheckboxesElement';
import { MultiSelectDropdown } from './ui-elements/MultiSelectDropdown';
import { PaginationElement } from './ui-elements/PaginationElement';
import { PasswordInputElement } from './ui-elements/PasswordInputElement';
import { ProgressBarElement } from './ui-elements/ProgressBarElement';
import { RadioGroupElement } from './ui-elements/RadioGroupElement';
import { SearchInputElement } from './ui-elements/SearchInputElement';
import { SingleCheckboxElement } from './ui-elements/SingleCheckboxElement';
import { SingleSelectDropdown } from './ui-elements/SingleSelectDropdown';
import { SliderElement } from './ui-elements/SliderElement';
import { StarRatingElement } from './ui-elements/StarRatingElement';
import { TabsElement } from './ui-elements/TabsElement';
import { TextAreaElement } from './ui-elements/TextAreaElement';
import { TextFieldElement } from './ui-elements/TextFieldElement';
import { ToggleSwitchElement } from './ui-elements/ToggleSwitchElement';
import { ToastNotificationElement } from './ui-elements/ToastNotificationElement';
import { TooltipElement } from './ui-elements/TooltipElement';

export function UiElementsPage() {
  return (
    <main className="page ui-elements-page">
      <header className="page-head">
        <p className="eyebrow">Pattern library · 23 elements</p>
        <h1>UI Elements</h1>
        <p>Interactive examples of the interface elements this catalog is built from.</p>
      </header>

      <h2 className="section-head">Basic elements</h2>
      <TextFieldElement />
      <TextAreaElement />
      <ClickCounterButton />
      <SingleCheckboxElement />
      <MultiCheckboxesElement />
      <RadioGroupElement />
      <SingleSelectDropdown />
      <MultiSelectDropdown />

      <h2 className="section-head">Interactive elements</h2>
      <ToggleSwitchElement />
      <SliderElement />
      <DateInputElement />
      <FileUploadElement />
      <SearchInputElement />
      <PasswordInputElement />

      <h2 className="section-head">Complex components</h2>
      <AccordionElement />
      <TabsElement />
      <DataTableElement />
      <PaginationElement />

      <h2 className="section-head">Advanced elements</h2>
      <ProgressBarElement />
      <ToastNotificationElement />
      <ModalDialogElement />
      <TooltipElement />
      <StarRatingElement />
    </main>
  );
}
