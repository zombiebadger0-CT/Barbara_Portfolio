import React from 'react';
import clsx from 'clsx';
import {
  BriefcaseBusiness,
  CircleHelp,
  Code,
  FileText,
  FileUser,
  Folder,
  GitBranch,
  Globe,
  GraduationCap,
  Megaphone,
  MessageSquareQuote,
  PenLine,
  Presentation,
  Printer,
  UserRound,
} from 'lucide-react';

import styles from './styles.module.css';

/**
 * Icons from Lucide (https://lucide.dev) for the clickable cards on the
 * homepage and on section landing pages (Portfolio, CV and Recommendations).
 *
 * To give a page's card an icon, add this to the page's frontmatter:
 *
 *   sidebar_custom_props:
 *     icon: printer
 *
 * For a folder with a _category_.json file, add this to that file instead:
 *
 *   "customProps": {"icon": "code"}
 *
 * For the Online help card, set customProps in docusaurus.config.js.
 *
 * To use an icon that isn't listed below, find it on lucide.dev, import it
 * above, and add it to this list. Its name here is the name shown on
 * lucide.dev (lowercase, with hyphens).
 *
 * Pages without an icon get a page icon, and folders get a folder icon.
 */
const icons = {
  'briefcase-business': BriefcaseBusiness,
  'circle-help': CircleHelp,
  code: Code,
  'file-text': FileText,
  'file-user': FileUser,
  folder: Folder,
  'git-branch': GitBranch,
  globe: Globe,
  'graduation-cap': GraduationCap,
  megaphone: Megaphone,
  'message-square-quote': MessageSquareQuote,
  'pen-line': PenLine,
  presentation: Presentation,
  printer: Printer,
  'user-round': UserRound,
};

export default function CardIcon({name, fallback = 'file-text', className}) {
  const Icon = icons[name] ?? icons[fallback];
  // Decorative: the card title already says what the card is, so screen
  // readers skip the icon.
  return (
    <span className={clsx(styles.tile, className)} aria-hidden="true">
      <Icon size={22} strokeWidth={2} focusable="false" />
    </span>
  );
}
