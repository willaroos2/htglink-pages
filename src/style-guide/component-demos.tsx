// One entry per shadcn component the prototype uses. Variant and size names are
// read from each component's source file, so a new variant shows up here by itself.
import type { ComponentProps, ReactNode } from 'react'
import { Bookmark, ChevronRight, Inbox, MoreHorizontal, Plus, Trash2, Search } from 'lucide-react'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'
import { Input } from '@/components/ui/input'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group'
import { Item, ItemActions, ItemContent, ItemDescription, ItemMedia, ItemTitle } from '@/components/ui/item'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList } from '@/components/ui/navigation-menu'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { Cell, StateGrid, SubHeading, VariantTable } from './parts'
import { STATUS_LABELS } from '@/domain/types'
import { uiSource, variantKeys } from './source'

export interface ComponentEntry {
  id: string
  name: string
  /** File name in src/components/ui. */
  file: string
  usage: string
  Demo: () => ReactNode
  /** Rendered already open, in its own frame, for overlays like dialogs and menus. */
  Open?: () => ReactNode
  openHeight?: number
}

/** The values of a `size?: "a" | "b"` prop in a component's source. */
function unionProp(file: string, prop: string): string[] {
  const m = new RegExp(`${prop}\\?:\\s*([^\\n]+)`).exec(uiSource(file))
  return m ? [...m[1].matchAll(/"([\w-]+)"/g)].map((x) => x[1]) : []
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <SubHeading>{title}</SubHeading>
      {/* A light border so it's clear where the components start and end. */}
      <div className="min-w-0 rounded-xl border p-4">{children}</div>
    </div>
  )
}

const noop = () => {}
const preventDefault = (e: { preventDefault: () => void }) => e.preventDefault()

/* Button ------------------------------------------------------------------ */

type ButtonVariant = ComponentProps<typeof Button>['variant']
type ButtonSize = ComponentProps<typeof Button>['size']
const BUTTON_VARIANTS = variantKeys(uiSource('button'), 'variant')
const BUTTON_SIZES = variantKeys(uiSource('button'), 'size')

function ButtonDemo() {
  return (
    <>
      <Block title="Variants × sizes">
        <VariantTable
          rows={BUTTON_VARIANTS}
          columns={BUTTON_SIZES}
          render={(variant, size) => (
            <Button variant={variant as ButtonVariant} size={size as ButtonSize} aria-label={size.startsWith('icon') ? 'Add' : undefined}>
              {size.startsWith('icon') ? <Plus /> : 'Button'}
            </Button>
          )}
        />
      </Block>
      <Block title="With an icon">
        <div className="flex flex-wrap gap-3">
          {BUTTON_VARIANTS.map((v) => (
            <Button key={v} variant={v as ButtonVariant}>
              <Bookmark data-icon="inline-start" /> Save to list
            </Button>
          ))}
        </div>
      </Block>
      <Block title="States">
        <StateGrid
          rows={BUTTON_VARIANTS}
          states={['live', 'default', 'hover', 'focus', 'pressed', 'disabled']}
          render={(variant, { disabled }) => (
            <Button variant={variant as ButtonVariant} disabled={disabled}>
              Button
            </Button>
          )}
        />
      </Block>
    </>
  )
}

/* Badge ------------------------------------------------------------------- */

type BadgeVariant = ComponentProps<typeof Badge>['variant']
const BADGE_VARIANTS = variantKeys(uiSource('badge'), 'variant')

function BadgeDemo() {
  return (
    <>
      <Block title="Variants">
        <VariantTable rows={['badge']} columns={BADGE_VARIANTS} render={(_, v) => <Badge variant={v as BadgeVariant}>Housing</Badge>} />
      </Block>
      <Block title="States (only when the badge is a link)">
        <StateGrid
          rows={BADGE_VARIANTS}
          states={['live', 'default', 'hover', 'focus']}
          render={(v) => (
            <Badge asChild variant={v as BadgeVariant}>
              <a href="#badge" onClick={preventDefault}>
                Housing
              </a>
            </Badge>
          )}
        />
      </Block>
    </>
  )
}

/* Avatar ------------------------------------------------------------------ */

const AVATAR_SIZES = unionProp('avatar', 'size')

function AvatarDemo() {
  return (
    <>
      <Block title="Sizes (initials fallback; no logo image)">
        <div className="flex items-end gap-6">
          {AVATAR_SIZES.map((s) => (
            <Cell key={s} label={s}>
              <Avatar size={s as ComponentProps<typeof Avatar>['size']}>
                <AvatarFallback>PU</AvatarFallback>
              </Avatar>
            </Cell>
          ))}
        </div>
      </Block>
      <Block title="Organizations (as the app styles them: square corners)">
        <div className="flex items-end gap-6">
          <Cell label="rounded-md">
            <Avatar className="size-10 rounded-md after:rounded-md">
              <AvatarFallback className="rounded-md text-xs">PU</AvatarFallback>
            </Avatar>
          </Cell>
          <Cell label="AvatarGroup + count">
            <AvatarGroup>
              {['PU', 'NW', 'HF'].map((i) => (
                <Avatar key={i} className="size-9 rounded-md after:rounded-md">
                  <AvatarFallback className="rounded-md text-xs">{i}</AvatarFallback>
                </Avatar>
              ))}
              <AvatarGroupCount className="size-9 rounded-md text-xs">+6</AvatarGroupCount>
            </AvatarGroup>
          </Cell>
        </div>
      </Block>
    </>
  )
}

/* Card -------------------------------------------------------------------- */

const CARD_SIZES = unionProp('card', 'size')

function CardDemo() {
  return (
    <Block title="Sizes">
      <div className="grid gap-4 md:grid-cols-2">
        {CARD_SIZES.map((s) => (
          <Cell key={s} label={`size="${s}"`}>
            <Card size={s as ComponentProps<typeof Card>['size']} className="w-full">
              <CardHeader>
                <CardTitle>Organization details</CardTitle>
                <CardDescription>Who they serve and how to reach them.</CardDescription>
                <CardAction>
                  <Button variant="outline" size="sm">
                    Edit
                  </Button>
                </CardAction>
              </CardHeader>
              <CardContent>Card content: detail lists, rows and text.</CardContent>
              <CardFooter>
                <Button size="sm">Save</Button>
              </CardFooter>
            </Card>
          </Cell>
        ))}
      </div>
    </Block>
  )
}

/* Tabs -------------------------------------------------------------------- */

type TabsVariant = ComponentProps<typeof TabsList>['variant']
const TABS_VARIANTS = variantKeys(uiSource('tabs'), 'variant')

function TabsDemo() {
  return (
    <>
      <Block title="Variants">
        <div className="grid gap-6 md:grid-cols-2">
          {TABS_VARIANTS.map((v) => (
            <Cell key={v} label={v}>
              <Tabs defaultValue="about">
                <TabsList variant={v as TabsVariant}>
                  <TabsTrigger value="about">About</TabsTrigger>
                  <TabsTrigger value="feedback">Feedback</TabsTrigger>
                  <TabsTrigger value="updates">Updates</TabsTrigger>
                </TabsList>
                <TabsContent value="about" className="pt-2 text-sm text-muted-foreground">
                  About this resource…
                </TabsContent>
                <TabsContent value="feedback" className="pt-2 text-sm text-muted-foreground">
                  Feedback…
                </TabsContent>
                <TabsContent value="updates" className="pt-2 text-sm text-muted-foreground">
                  Updates…
                </TabsContent>
              </Tabs>
            </Cell>
          ))}
        </div>
      </Block>
      <Block title="Trigger states">
        <StateGrid
          rows={TABS_VARIANTS}
          states={['default', 'hover', 'focus', 'selected', 'disabled']}
          render={(v, { selected, disabled }) => (
            <Tabs value={selected ? 'tab' : 'other'}>
              <TabsList variant={v as TabsVariant}>
                <TabsTrigger value="tab" disabled={disabled}>
                  Feedback
                </TabsTrigger>
              </TabsList>
            </Tabs>
          )}
        />
      </Block>
    </>
  )
}

/* Item (list row) --------------------------------------------------------- */

type ItemVariant = ComponentProps<typeof Item>['variant']
type ItemSize = ComponentProps<typeof Item>['size']
const ITEM_VARIANTS = variantKeys(uiSource('item'), 'variant')
const ITEM_SIZES = variantKeys(uiSource('item'), 'size')

function Row({ variant, size, link }: { variant?: string; size?: string; link?: boolean }) {
  const body = (
    <>
      <ItemMedia variant="icon">
        <Bookmark />
      </ItemMedia>
      <ItemContent>
        <ItemTitle>Saved Local Campaign Coaching</ItemTitle>
        <ItemDescription>Oct 6, 2026 · Language access list</ItemDescription>
      </ItemContent>
      <ItemActions>
        <ChevronRight className="size-4 text-muted-foreground" />
      </ItemActions>
    </>
  )
  return link ? (
    <Item variant={variant as ItemVariant} size={size as ItemSize} asChild>
      <a href="#item" onClick={preventDefault}>
        {body}
      </a>
    </Item>
  ) : (
    <Item variant={variant as ItemVariant} size={size as ItemSize}>
      {body}
    </Item>
  )
}

function ItemDemo() {
  return (
    <>
      <Block title="Variants × sizes">
        <div className="grid gap-4 lg:grid-cols-3">
          {ITEM_VARIANTS.flatMap((v) =>
            ITEM_SIZES.map((s) => (
              <Cell key={`${v}-${s}`} label={`${v} · ${s}`}>
                <Row variant={v} size={s} />
              </Cell>
            )),
          )}
        </div>
      </Block>
      <Block title="States (rows that are links)">
        <StateGrid
          rows={['outline']}
          states={['live', 'default', 'hover', 'focus']}
          render={(v) => (
            <div className="w-80">
              <Row variant={v} link />
            </div>
          )}
        />
      </Block>
    </>
  )
}

/* Empty ------------------------------------------------------------------- */

function EmptyDemo() {
  return (
    <Block title="As used in the app (dashed border, icon)">
      <Empty className="border border-dashed">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <Inbox />
          </EmptyMedia>
          <EmptyTitle>No feedback yet</EmptyTitle>
          <EmptyDescription>When organizations share feedback on this resource, it shows here.</EmptyDescription>
        </EmptyHeader>
      </Empty>
    </Block>
  )
}

/* Input ------------------------------------------------------------------- */

const FIELD_STATES = ['live', 'default', 'filled', 'hover', 'focus', 'disabled', 'error'] as const

function InputDemo() {
  return (
    <>
      <Block title="With a label">
        <div className="flex max-w-sm flex-col gap-2">
          <Label htmlFor="sg-list-name">List name</Label>
          <Input id="sg-list-name" placeholder="e.g. Language access" />
        </div>
      </Block>
      <Block title="States">
        <StateGrid
          rows={['input']}
          states={[...FIELD_STATES]}
          render={(_, { disabled, invalid, filled }) => (
            <Input
              className="w-48"
              aria-label="List name"
              placeholder="List name"
              defaultValue={filled ? 'Language access' : undefined}
              disabled={disabled}
              aria-invalid={invalid || undefined}
            />
          )}
        />
      </Block>
    </>
  )
}

/* Input group (search) ---------------------------------------------------- */

function InputGroupDemo() {
  return (
    <Block title="States (the search field in the top bar)">
      <StateGrid
        rows={['search']}
        states={[...FIELD_STATES]}
        render={(_, { disabled, invalid, filled }) => (
          <InputGroup className="w-56" data-disabled={disabled || undefined}>
            <InputGroupAddon>
              <Search aria-hidden />
            </InputGroupAddon>
            <InputGroupInput
              type="search"
              placeholder="Search"
              aria-label="Search"
              defaultValue={filled ? 'housing' : undefined}
              disabled={disabled}
              aria-invalid={invalid || undefined}
            />
          </InputGroup>
        )}
      />
    </Block>
  )
}

/* Select ------------------------------------------------------------------ */

const SELECT_SIZES = unionProp('select', 'size')
const STATUSES = Object.values(STATUS_LABELS)

function StatusSelect({ size, disabled, invalid, open }: { size?: string; disabled?: boolean; invalid?: boolean; open?: boolean }) {
  return (
    <Select defaultValue="Want to use" disabled={disabled} open={open} onOpenChange={open ? noop : undefined}>
      <SelectTrigger size={size as ComponentProps<typeof SelectTrigger>['size']} aria-label="Status" aria-invalid={invalid || undefined} className="w-44">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {STATUSES.map((s) => (
          <SelectItem key={s} value={s}>
            {s}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

function SelectDemo() {
  return (
    <Block title="Sizes and states (the status picker under Save to list)">
      <StateGrid
        rows={SELECT_SIZES}
        states={['live', 'default', 'hover', 'focus', 'disabled', 'error']}
        render={(size, { disabled, invalid }) => <StatusSelect size={size} disabled={disabled} invalid={invalid} />}
      />
    </Block>
  )
}

/* Label ------------------------------------------------------------------- */

function LabelDemo() {
  return (
    <Block title="Default">
      <div className="flex max-w-sm flex-col gap-2">
        <Label htmlFor="sg-label">Organization name</Label>
        <Input id="sg-label" placeholder="Promotoras Unidas of Merced" />
      </div>
    </Block>
  )
}

/* Dialog ------------------------------------------------------------------ */

function NewListDialog({ open }: { open?: boolean }) {
  return (
    <Dialog open={open} onOpenChange={open ? noop : undefined}>
      <DialogTrigger asChild>
        <Button variant="outline">New list…</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>New list</DialogTitle>
          <DialogDescription>The resource is saved to the new list.</DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-2">
          <Label htmlFor="sg-new-list">List name</Label>
          <Input id="sg-new-list" placeholder="e.g. Language access" />
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <Button>Create list</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

/* Dropdown menu ----------------------------------------------------------- */

function ListMenu({ open }: { open?: boolean }) {
  return (
    <DropdownMenu open={open} onOpenChange={open ? noop : undefined} modal={!open}>
      <DropdownMenuTrigger asChild>
        <Button>
          <Bookmark data-icon="inline-start" /> Save to list
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-56">
        <DropdownMenuLabel>Save to</DropdownMenuLabel>
        <DropdownMenuRadioGroup value="lst-1">
          <DropdownMenuRadioItem value="lst-1">Language access</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="lst-2" data-force={open ? 'focus' : undefined}>
            Youth programs
          </DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="lst-3" disabled>
            Archived list
          </DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <Plus /> New list…
        </DropdownMenuItem>
        <DropdownMenuItem variant="destructive">
          <Trash2 /> Remove from My Resources
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/* Sheet ------------------------------------------------------------------- */

function MenuSheet({ open }: { open?: boolean }) {
  return (
    <Sheet open={open} onOpenChange={open ? noop : undefined}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="Menu">
          <MoreHorizontal />
        </Button>
      </SheetTrigger>
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle>Menu</SheetTitle>
          <SheetDescription>Every section of the prototype.</SheetDescription>
        </SheetHeader>
        <nav className="flex flex-col gap-1 px-4 text-sm">
          {['Home', 'Explore', 'My Resources', 'My Network'].map((l) => (
            <a key={l} href="#sheet" onClick={preventDefault} className="rounded-md px-2 py-1.5 hover:bg-muted">
              {l}
            </a>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  )
}

/* Navigation menu --------------------------------------------------------- */

function NavLinks({ active = 'Explore' }: { active?: string }) {
  return (
    <NavigationMenu viewport={false} aria-label="Example navigation">
      <NavigationMenuList className="gap-1">
        {['Home', 'Explore', 'My Resources'].map((l) => (
          <NavigationMenuItem key={l}>
            <NavigationMenuLink href="#nav" onClick={preventDefault} active={l === active}>
              {l}
            </NavigationMenuLink>
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>
    </NavigationMenu>
  )
}

function NavigationDemo() {
  return (
    <>
      <Block title="Default styling (the top bar adds an underline for the active link)">
        <NavLinks />
      </Block>
      <Block title="Link states">
        <StateGrid
          rows={['link']}
          states={['live', 'default', 'hover', 'focus', 'selected']}
          render={(_, { selected }) => (
            <NavigationMenu viewport={false} aria-label="Example">
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuLink href="#nav" onClick={preventDefault} active={selected}>
                    Explore
                  </NavigationMenuLink>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          )}
        />
      </Block>
    </>
  )
}

/* Separator --------------------------------------------------------------- */

function SeparatorDemo() {
  return (
    <Block title="Orientations">
      <div className="flex max-w-sm flex-col gap-3 text-sm">
        <span>Feedback from Promotoras Unidas</span>
        <Separator />
        <div className="flex h-5 items-center gap-3">
          <span>4 links</span>
          <Separator orientation="vertical" />
          <span>1 in common</span>
        </div>
      </div>
    </Block>
  )
}

/* Tooltip ----------------------------------------------------------------- */

function OrgTooltip({ open }: { open?: boolean }) {
  return (
    <Tooltip open={open}>
      <TooltipTrigger asChild>
        <Avatar className="size-9 rounded-md after:rounded-md">
          <AvatarFallback className="rounded-md text-xs">PU</AvatarFallback>
        </Avatar>
      </TooltipTrigger>
      <TooltipContent>Promotoras Unidas of Merced</TooltipContent>
    </Tooltip>
  )
}

/* Accordion --------------------------------------------------------------- */

function AccordionDemo() {
  return (
    <>
      <Block title="Status groups on a list (several can be open)">
        <Accordion type="multiple" defaultValue={['want']} className="max-w-xl">
          <AccordionItem value="want">
            <AccordionTrigger>Want to use (3)</AccordionTrigger>
            <AccordionContent>The list's resources with this status.</AccordionContent>
          </AccordionItem>
          <AccordionItem value="using">
            <AccordionTrigger>Currently using (1)</AccordionTrigger>
            <AccordionContent>The list's resources with this status.</AccordionContent>
          </AccordionItem>
          <AccordionItem value="stopped">
            <AccordionTrigger disabled>Did not finish (0)</AccordionTrigger>
            <AccordionContent />
          </AccordionItem>
        </Accordion>
      </Block>
      <Block title="Trigger states">
        <StateGrid
          rows={['trigger']}
          states={['default', 'hover', 'focus', 'disabled']}
          render={(_, { disabled }) => (
            <Accordion type="single" collapsible className="w-56">
              <AccordionItem value="a">
                <AccordionTrigger disabled={disabled}>Completed use (7)</AccordionTrigger>
                <AccordionContent />
              </AccordionItem>
            </Accordion>
          )}
        />
      </Block>
    </>
  )
}

/* Table ------------------------------------------------------------------- */

function TableDemo() {
  const rows = [
    ['Talking About Vaccines in Rural Communities', 'Rural Health Message Center', 'Education'],
    ['Local Campaign Coaching', 'Rural Health Message Center', 'Consultation'],
    ['Plain Language Medication Guides', 'Plain Words Health Studio', 'Materials'],
  ]
  return (
    <Block title="Default (rows highlight on hover)">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Provider</TableHead>
            <TableHead>Category</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map(([name, provider, category]) => (
            <TableRow key={name}>
              <TableCell className="font-medium">{name}</TableCell>
              <TableCell className="text-muted-foreground">{provider}</TableCell>
              <TableCell>{category}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Block>
  )
}

/* Radio group ------------------------------------------------------------- */

function RadioGroupDemo() {
  return (
    <Block title="Live (try it)">
      <RadioGroup defaultValue="want_to_use" aria-label="Status">
        {Object.entries(STATUS_LABELS).map(([value, label]) => (
          <Label key={value} className="font-normal">
            <RadioGroupItem value={value} />
            {label}
          </Label>
        ))}
      </RadioGroup>
    </Block>
  )
}

/* Alert dialog ------------------------------------------------------------ */

function DeleteListDialog({ open }: { open?: boolean }) {
  return (
    <AlertDialog open={open} onOpenChange={open ? noop : undefined}>
      <AlertDialogTrigger asChild>
        <Button variant="destructive">
          <Trash2 data-icon="inline-start" /> Delete list
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete “Language access”?</AlertDialogTitle>
          <AlertDialogDescription>
            Its 4 resources will be removed from My Resources. Your usage history and feedback are kept.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction variant="destructive">Delete list</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

function LiveOverlay({ hint, children }: { hint: string; children: ReactNode }) {
  return (
    <Block title="Live (try it)">
      <div className="flex items-center gap-3">
        {children}
        <span className="text-sm text-muted-foreground">{hint}</span>
      </div>
    </Block>
  )
}

const centered = (node: ReactNode) => <div className="flex justify-center p-8">{node}</div>
const topLeft = (node: ReactNode) => <div className="p-4">{node}</div>

const ENTRIES: ComponentEntry[] = [
  {
    id: 'accordion',
    name: 'Accordion',
    file: 'accordion',
    usage: 'Sections that open and close in place, like the full answers of a review on My Resources.',
    Demo: AccordionDemo,
  },
  {
    id: 'table',
    name: 'Table',
    file: 'table',
    usage: 'Rows of resources with several columns to compare. On phones, the app shows the same rows stacked instead.',
    Demo: TableDemo,
  },
  {
    id: 'alert-dialog',
    name: 'Alert dialog',
    file: 'alert-dialog',
    usage: 'Confirming something that can’t be undone, like deleting a list. Say what will happen in plain words.',
    Demo: () => (
      <LiveOverlay hint="Opens the confirmation.">
        <DeleteListDialog />
      </LiveOverlay>
    ),
    Open: () => centered(<DeleteListDialog open />),
    openHeight: 340,
  },
  {
    id: 'button',
    name: 'Button',
    file: 'button',
    usage:
      'Any action. Use the default (filled) variant for the one main action in a view, outline or secondary for others, ghost for actions in a toolbar or bar, link for inline text actions, destructive for removing things.',
    Demo: ButtonDemo,
  },
  {
    id: 'badge',
    name: 'Badge (chip)',
    file: 'badge',
    usage: 'Short labels: a resource’s category and tags, an organization type, a status. Not for actions; use a button.',
    Demo: BadgeDemo,
  },
  {
    id: 'input',
    name: 'Input',
    file: 'input',
    usage: 'Single-line text, always with a visible label. Error state comes from aria-invalid on the field.',
    Demo: InputDemo,
  },
  {
    id: 'input-group',
    name: 'Input group',
    file: 'input-group',
    usage: 'An input with an icon or button attached. Used for the search field in the top bar.',
    Demo: InputGroupDemo,
  },
  {
    id: 'select',
    name: 'Select',
    file: 'select',
    usage: 'Picking one value from a short fixed list, like a saved resource’s status.',
    Demo: SelectDemo,
    Open: () => topLeft(<StatusSelect open />),
    openHeight: 260,
  },
  { id: 'label', name: 'Label', file: 'label', usage: 'The visible name of a form field, linked to it with htmlFor.', Demo: LabelDemo },
  {
    id: 'card',
    name: 'Card',
    file: 'card',
    usage: 'Groups related content into a block: page sections, profile panels, resource cards.',
    Demo: CardDemo,
  },
  {
    id: 'item',
    name: 'Item (list row)',
    file: 'item',
    usage: 'A row in a list: activity, screen links. Make it a link (asChild) when the whole row opens something.',
    Demo: ItemDemo,
  },
  {
    id: 'avatar',
    name: 'Avatar',
    file: 'avatar',
    usage: 'An organization’s logo, falling back to its initials. Organizations use square corners; groups overlap with a +N count.',
    Demo: AvatarDemo,
  },
  {
    id: 'tabs',
    name: 'Tabs',
    file: 'tabs',
    usage: 'Switching between views of the same thing. The app uses the line variant on resource and profile pages and My Resources; View list has large folder tabs.',
    Demo: TabsDemo,
  },
  {
    id: 'navigation-menu',
    name: 'Navigation menu',
    file: 'navigation-menu',
    usage: 'The top bar’s links on desktop. The current section is marked active.',
    Demo: NavigationDemo,
  },
  {
    id: 'dropdown-menu',
    name: 'Dropdown menu',
    file: 'dropdown-menu',
    usage: 'A short list of actions or choices from a button: Save to list, the Profile menu, Unlink.',
    Demo: () => (
      <LiveOverlay hint="Opens the menu.">
        <ListMenu />
      </LiveOverlay>
    ),
    Open: () => topLeft(<ListMenu open />),
    openHeight: 300,
  },
  {
    id: 'dialog',
    name: 'Dialog (modal)',
    file: 'dialog',
    usage: 'A focused task that needs input before going back, such as naming a new list. Keep them rare.',
    Demo: () => (
      <LiveOverlay hint="Opens the dialog.">
        <NewListDialog />
      </LiveOverlay>
    ),
    Open: () => centered(<NewListDialog open />),
    openHeight: 380,
  },
  {
    id: 'sheet',
    name: 'Sheet',
    file: 'sheet',
    usage: 'A panel that slides in from the edge. The app uses it for the menu on phones and tablets.',
    Demo: () => (
      <LiveOverlay hint="Opens the sheet.">
        <MenuSheet />
      </LiveOverlay>
    ),
    Open: () => topLeft(<MenuSheet open />),
    openHeight: 380,
  },
  {
    id: 'tooltip',
    name: 'Tooltip',
    file: 'tooltip',
    usage: 'The full name behind an avatar or icon, on hover or keyboard focus. Never the only place for important information.',
    Demo: () => (
      <LiveOverlay hint="Hover or tab to the avatar.">
        <OrgTooltip />
      </LiveOverlay>
    ),
    Open: () => centered(<OrgTooltip open />),
    openHeight: 140,
  },
  {
    id: 'empty',
    name: 'Empty state',
    file: 'empty',
    usage: 'When a list or tab has nothing in it yet: say what will appear and, if possible, how to get there.',
    Demo: EmptyDemo,
  },
  {
    id: 'radio-group',
    name: 'Radio group',
    file: 'radio-group',
    usage: 'Picking one of a few options when each needs room for a note, as in Change status and Move or remove on My Resources.',
    Demo: RadioGroupDemo,
  },
  { id: 'separator', name: 'Separator', file: 'separator', usage: 'A thin line between groups of content.', Demo: SeparatorDemo },
]

/** Every entry, in alphabetical order. */
export const COMPONENTS = [...ENTRIES].sort((a, b) => a.name.localeCompare(b.name))
