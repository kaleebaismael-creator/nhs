# Nyamata High School Academics Page Implementation Plan

**Date**: 2026-12-11 | **Spec**: User-provided confirmed academic information

## Summary

Update the Academics page to publish the confirmed Rwanda National Curriculum,
Ordinary Level foundation, and exactly three Advanced Level combinations. Use
the user-provided school photograph in the Academics hero, keep programme
cards image-free except for user-provided maths/science, interdisciplinary,
and humanities images, retain the established school design system, and add
the welcoming international admissions message without implying a separate
international curriculum.

This plan is scoped to the Academics page. The shared site header and footer,
other information pages, and dependencies remain unchanged.

## Technical Context

**Framework**: Next.js 16.5.1 App Router
**Language**: TypeScript with React 19.3
**Content source**: `src/lib/content.ts`
**Current page route**: `src/app/[slug]/page.tsx`, resolving `/academics`
**Shared styling**: `src/app/globals.css`
**Photography**: User-provided school photo at `public/academics-hero.png`
for the Academics hero, a mathematics image at
`public/academics-science.png` for the science pathway card, and the
user-provided physics illustration at `public/academics-interdisciplinary.png`
for the interdisciplinary pathway card, plus the open book image at
`public/academics-humanities.png` for the Arts and Humanities card.
**Storage**: Static page content; no database or API changes.

The current Academics content is a generic information page with a confirmation
notice and placeholder O Level/A Level text. The implementation should replace
those placeholders only for Academics and leave the generic rendering of other
routes intact.

## Confirmed Content Contract

- **Curriculum**: Nyamata High School follows the Rwanda National Curriculum
  and offers Ordinary Level (O Level) and Advanced Level (A Level).
- **Ordinary Level**: Present O Level as the foundational stage of secondary
  education, developing broad knowledge and essential competencies while
  preparing learners for Advanced Level. Do not list or imply O Level subject
  combinations.
- **Advanced Level combination 1 — MATHEMATICS, PHYSICS, CHEMISTRY AND
  BIOLOGY**:
  - Subjects: Mathematics; Physics; Chemistry; Biology.
  - Description: A science-focused pathway that develops scientific inquiry,
    analytical reasoning, and problem-solving.
- **Advanced Level combination 2 — MATHEMATICS, PHYSICS, ECONOMICS AND
  GEOGRAPHY**:
  - Subjects: Mathematics; Physics; Economics; Geography.
  - Description: An interdisciplinary pathway connecting mathematical and
    scientific reasoning with economic understanding and geographical
    perspectives.
- **Advanced Level combination 3 — ARTS AND HUMANITIES**:
  - Subjects: Literature in English; Psychology; Geography; History.
  - Description: A pathway exploring human behaviour, literature, societies,
    historical developments, and the world around us.
- **International welcome**: Use the exact headline “A School Without
  Borders.” Welcome students from throughout Rwanda and internationally. Make
  no claim that the school offers a different or international curriculum.
- **Photography**: Use the user-provided photo at
  `public/academics-hero.png` in the Academics hero, with factual alt text.
  Place the user-provided mathematics image at
  `public/academics-science.png` in the Mathematics, Physics, Chemistry and
  Biology card. Place the user-provided physics illustration at
  `public/academics-interdisciplinary.png` in the Mathematics, Physics,
  Economics and Geography card. Place the supplied open-book photo at
  `public/academics-humanities.png` in the Arts and Humanities card.
- **Hard exclusions**: Add no subjects, combinations, examination boards,
  qualifications, partnerships, facilities, or academic achievements beyond
  those explicitly confirmed above.

## Constitution Check

No project `constitution.md` was found. The user's confirmed facts and accuracy
rules are the governing constraints for this implementation:

- State that the school follows the Rwanda National Curriculum.
- Do not invent O Level subject combinations.
- Render the three A Level combinations with exactly the supplied subjects.
- Do not claim an international curriculum or add unconfirmed facilities,
  qualifications, examination boards, partnerships, or achievements.
- Preserve the current shared header and footer.

**Result**: Pass, subject to the above constraints being applied and validated.

## Applied Guidelines

This is a focused website content and presentation update, not a framework
migration. No migration guideline applies. Reuse the installed Next.js
`Image` component, existing content conventions, and existing CSS design
tokens.

## Implementation Steps

### Phase 1: Foundational content

#### Step 1.1: [Confirmed curriculum and program data]

- **Requirements**: REQ-001, REQ-002, REQ-003, REQ-004, REQ-005, REQ-009
- **Design inputs**: User-provided confirmed academic information.
- **Description**: Update the Academics page metadata and add typed, static
  curriculum and program data in `src/lib/content.ts`. Keep the three A Level
  subject lists exact and ordered as supplied. The O Level entry must describe
  the foundational stage without listing subjects or combinations.

### Phase 2: [US1] Academic pathways

#### Step 2.1: [US1] Build the curriculum and academic program presentation

- **Requirements**: REQ-001, REQ-002, REQ-003, REQ-004, REQ-005, REQ-006,
  REQ-008, REQ-009
- **Design inputs**: Existing Academics route, user-provided hero photo, and
  the established navy, gold, ivory, serif, and sans-serif design system.
- **Description**: Add a page-specific Academics presentation component and
  render it from `src/app/[slug]/page.tsx` only for `/academics`. Place the
  supplied photo in this page's hero. Present the Rwanda National Curriculum
  prominently, followed by O Level and three distinguishable A Level cards.
  Each A Level card includes its supplied image, exact combination name, all
  and only its supplied subjects, and supplied short description.

#### Step 2.2: Style program cards responsively

- **Requirements**: REQ-006, REQ-008, REQ-009
- **Design inputs**: Existing CSS variables and responsive patterns in
  `src/app/globals.css`.
- **Description**: Add scoped Academics styles in `src/app/globals.css`.
  Distinguish the three cards with restrained navy/gold/ivory accents, preserve
  readable subject lists, and adapt the image-bearing hero and three cards for
  tablet and mobile without horizontal overflow. Do not change global
  header/footer styles.

### Phase 3: [US2] Welcoming admissions message

#### Step 3.1: [US2] Add “A School Without Borders.”

- **Requirements**: REQ-007, REQ-008, REQ-009
- **Design inputs**: User-provided headline and confirmed admissions message.
- **Description**: Add a welcoming section with the exact headline “A School
  Without Borders.” State that Nyamata High School welcomes students from
  throughout Rwanda and internationally, while making clear that the school
  follows the Rwanda National Curriculum. Do not suggest a separate
  international curriculum or add unconfirmed admissions details.

### Phase 4: Polish and validation

#### Step 4.1: Verify accuracy, accessibility, and responsive behavior

- **Requirements**: REQ-001 through REQ-009
- **Design inputs**: This plan's acceptance criteria.
- **Description**: Run lint and TypeScript checks; inspect `/academics` at
  desktop, tablet, and mobile widths; verify photo loading, alt text, layout,
  and preservation of the shared header/footer. Check the rendered subject
  names against the confirmed lists and ensure no removed or invented subjects
  appear.

## Project Structure

```text
src/
  app/
    [slug]/
      page.tsx                 # Route-specific Academics rendering
    globals.css                # Scoped responsive Academics styles
  components/
    academics-content.tsx      # New Academics page content presentation
  lib/
    content.ts                 # Confirmed curriculum and combination data
public/
  academics-hero.png          # User-provided Academics hero photograph
  academics-science.png       # User-provided Mathematics/science card image
  academics-interdisciplinary.png # User-provided physics illustration
  academics-humanities.png    # User-provided Arts and Humanities card image
```

## Task Breakdown

### Phase 1: Foundational content

- [x] T001 [Plan:1.1] Add the confirmed curriculum, O Level description, and three exact A Level combination records in `src/lib/content.ts`.

### Phase 2: Academic pathways

- [x] T002 [US1] [Plan:2.1] Create the Academics presentation in `src/components/academics-content.tsx` with the curriculum identity, O Level foundation, three subject-accurate cards, and their supplied images.
- [x] T003 [US1] [Plan:2.1] Render the Academics presentation and supplied hero photo only for `/academics` from `src/app/[slug]/page.tsx`, preserving generic rendering for other slugs.
- [x] T004 [US1] [Plan:2.2] Add responsive hero-photo and Academics styles in `src/app/globals.css` using existing design tokens and no shared header/footer changes.

### Phase 3: International welcome

- [x] T005 [US2] [Plan:3.1] Add the “A School Without Borders.” section and confirmed welcome copy to `src/components/academics-content.tsx`, without suggesting a different curriculum.

### Phase 4: Polish and validation

- [x] T006 [Plan:4.1] Run ESLint and TypeScript checks, then verify exact subjects, image alt text, route rendering, responsive layouts, and unchanged shared header/footer.

## Requirement Mapping

| REQ ID | Description | Plan Items | Implementation Evidence |
|---|---|---|---|
| REQ-001 | Identify the Rwanda National Curriculum and both O/A Levels | 1.1, 2.1 | `src/lib/content.ts`, `src/components/academics-content.tsx` |
| REQ-002 | Describe O Level as foundational without inventing subjects | 1.1, 2.1 | `src/lib/content.ts`, `src/components/academics-content.tsx` |
| REQ-003 | Show the Mathematics, Physics, Chemistry and Biology combination with its supplied description | 1.1, 2.1, 2.2 | `src/lib/content.ts`, `src/components/academics-content.tsx`, `src/app/globals.css` |
| REQ-004 | Show the Mathematics, Physics, Economics and Geography combination with its supplied description | 1.1, 2.1, 2.2 | `src/lib/content.ts`, `src/components/academics-content.tsx`, `src/app/globals.css` |
| REQ-005 | Show the Arts and Humanities combination with its supplied subjects and description | 1.1, 2.1, 2.2 | `src/lib/content.ts`, `src/components/academics-content.tsx`, `src/app/globals.css` |
| REQ-006 | Distinguish the three cards with names, subjects, descriptions, and supplied images | 2.1, 2.2 | `src/app/[slug]/page.tsx`, `src/components/academics-content.tsx`, `src/app/globals.css`, `public/academics-hero.png`, `public/academics-science.png`, `public/academics-interdisciplinary.png`, `public/academics-humanities.png` |
| REQ-007 | Welcome students across Rwanda and internationally under the specified headline without claiming an international curriculum | 3.1 | `src/components/academics-content.tsx` |
| REQ-008 | Preserve the established design system, shared header/footer, and responsive behavior | 2.1, 2.2, 3.1, 4.1 | `src/app/[slug]/page.tsx`, `src/components/academics-content.tsx`, `src/app/globals.css` |
| REQ-009 | Avoid unconfirmed subjects, qualifications, boards, facilities, partnerships, and achievements | 1.1, 2.1, 3.1, 4.1 | `src/lib/content.ts`, `src/components/academics-content.tsx`, validation results |

## Acceptance Criteria

- The Academics page visibly identifies the Rwanda National Curriculum and
  Ordinary Level / Advanced Level.
- O Level is described as the foundation for Advanced Level and has no invented
  subject list.
- The A Level cards show exactly these subject lists:
  - Mathematics, Physics, Chemistry, Biology.
  - Mathematics, Physics, Economics, Geography.
  - Literature in English, Psychology, Geography, History.
- The Academics hero uses the supplied school photo with descriptive alt text.
  Each pathway card uses its supplied image with descriptive alt text and
  contains only confirmed academic content.
- The international welcome section uses “A School Without Borders.” and does
  not imply a different curriculum.
- The existing header, footer, and non-Academics page rendering remain intact.
- The page is readable and free of horizontal overflow on desktop, tablet, and
  mobile.

## Testing Strategy

- Run the repository ESLint command and `npx tsc --noEmit`.
- Verify `/academics` renders the curriculum identity, O Level foundation,
  exactly three A Level cards, and the international welcome section.
- Compare all rendered subjects against the lists above; assert no additional
  subject names or unconfirmed claims.
- Check the hero and all three pathway-card images at representative desktop,
  tablet, and mobile widths, including overflow and image alt text.
- Confirm shared header/footer and other generic information routes are
  unchanged.
