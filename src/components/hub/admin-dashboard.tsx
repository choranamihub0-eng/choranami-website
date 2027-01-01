import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import {
  Building2,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Loader2,
  Mail,
  MoreHorizontal,
  Pencil,
  Phone,
  Plus,
  School,
  Shield,
  Trash2,
  Users,
} from "lucide-react";

import { HubShell } from "@/components/hub/hub-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  changeHubRole,
  createHubSchool,
  createHubUser,
  deleteHubSchool,
  listHubUsers,
  updateHubSchool,
} from "@/lib/hub.functions";
import { HUB_ROLES, type HubRole } from "@/lib/hub-roles";

type ListHubUsersResult = Awaited<ReturnType<typeof listHubUsers>>;
type UserListItem = ListHubUsersResult["users"][number];
type School = ListHubUsersResult["schools"][number];
type Feedback = { tone: "success" | "error"; message: string } | null;

const ROLES: { value: HubRole; label: string; icon: typeof Shield }[] = [
  { value: "admin", label: "Admin", icon: Shield },
  { value: "tutor", label: "Tutor", icon: GraduationCap },
  { value: "reviewer", label: "Reviewer", icon: Users },
  { value: "learner", label: "Learner", icon: School },
];

const CREATE_ROLES: Exclude<HubRole, "admin">[] = ["learner", "tutor", "reviewer"];

const PAGE_SIZE = 10;

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function roleBadgeColor(role: HubRole) {
  switch (role) {
    case "admin":
      return "bg-cocoa text-warm-ivory hover:bg-cocoa/90";
    case "tutor":
      return "bg-antique-gold text-warm-ivory hover:bg-antique-gold/90";
    case "reviewer":
      return "bg-golden-yellow text-cocoa hover:bg-golden-yellow/90";
    case "learner":
      return "bg-secondary text-secondary-foreground hover:bg-secondary/90";
  }
}

function FeedbackAlert({ feedback }: { feedback: Feedback }) {
  if (!feedback) return null;
  return (
    <div
      role="alert"
      className={`rounded-lg px-4 py-3 text-sm ${
        feedback.tone === "success"
          ? "bg-green-100 text-green-900 dark:bg-green-900/20 dark:text-green-100"
          : "bg-destructive/10 text-destructive"
      }`}
    >
      {feedback.message}
    </div>
  );
}

function CreateUserDialog({
  schools,
  onCreated,
}: {
  schools: School[];
  onCreated: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [feedback, setFeedback] = useState<Feedback>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const createFn = useServerFn(createHubUser);
  const create = useMutation({ mutationFn: createFn });

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState<Exclude<HubRole, "admin">>("learner");
  const [schoolId, setSchoolId] = useState<string>("");
  const [guardianName, setGuardianName] = useState("");
  const [guardianPhone, setGuardianPhone] = useState("");
  const [guardianEmail, setGuardianEmail] = useState("");
  const [guardianRelationship, setGuardianRelationship] = useState("");

  const reset = () => {
    setEmail("");
    setPassword("");
    setFullName("");
    setPhone("");
    setRole("learner");
    setSchoolId("");
    setGuardianName("");
    setGuardianPhone("");
    setGuardianEmail("");
    setGuardianRelationship("");
    setFeedback(null);
  };

  const handleOpenChange = (next: boolean) => {
    setOpen(next);
    if (!next) reset();
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setFeedback(null);

    if (!email.trim() || !password || password.length < 10 || !fullName.trim()) {
      setFeedback({ tone: "error", message: "Please fill in email, password and full name." });
      return;
    }
    if (role === "learner" && !guardianName.trim()) {
      setFeedback({ tone: "error", message: "Guardian name is required for learners." });
      return;
    }

    setIsSubmitting(true);
    try {
      await create.mutateAsync({
        data: {
          email: email.trim(),
          password,
          full_name: fullName.trim(),
          phone: phone.trim() || undefined,
          role,
          school_id: schoolId && schoolId !== "none" ? schoolId : undefined,
          guardian:
            role === "learner"
              ? {
                  full_name: guardianName.trim(),
                  phone: guardianPhone.trim() || undefined,
                  email: guardianEmail.trim() || undefined,
                  relationship: guardianRelationship.trim() || "Parent/Guardian",
                }
              : undefined,
        },
      });
      setFeedback({ tone: "success", message: "Account created successfully." });
      onCreated();
      setTimeout(() => setOpen(false), 700);
    } catch (error) {
      setFeedback({
        tone: "error",
        message: error instanceof Error ? error.message : "Unable to create account.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button size="sm">
          <Plus className="mr-2 h-4 w-4" />
          Create account
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Create Learning Hub account</DialogTitle>
          <DialogDescription>
            Add a new user. Learner accounts require guardian details.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <FeedbackAlert feedback={feedback} />
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="new-email">Email</Label>
              <Input
                id="new-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="new-password">Password</Label>
              <Input
                id="new-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                minLength={10}
                required
              />
              <p className="text-xs text-muted-foreground">At least 10 characters.</p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="new-role">Role</Label>
              <Select value={role} onValueChange={(value) => setRole(value as Exclude<HubRole, "admin">)}>
                <SelectTrigger id="new-role">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {CREATE_ROLES.map((r) => (
                    <SelectItem key={r} value={r}>
                      {r.charAt(0).toUpperCase() + r.slice(1)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="new-full-name">Full name</Label>
              <Input
                id="new-full-name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="new-phone">Phone</Label>
              <Input
                id="new-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="new-school">School</Label>
              <Select value={schoolId} onValueChange={setSchoolId}>
                <SelectTrigger id="new-school">
                  <SelectValue placeholder="Select school" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">None</SelectItem>
                  {schools.map((school) => (
                    <SelectItem key={school.id} value={school.id}>
                      {school.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {role === "learner" && (
            <div className="space-y-4 rounded-lg border border-cocoa/10 bg-muted/30 p-4">
              <p className="text-sm font-medium">Guardian details</p>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="guardian-name">Full name</Label>
                  <Input
                    id="guardian-name"
                    value={guardianName}
                    onChange={(e) => setGuardianName(e.target.value)}
                    required={role === "learner"}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="guardian-phone">Phone</Label>
                  <Input
                    id="guardian-phone"
                    type="tel"
                    value={guardianPhone}
                    onChange={(e) => setGuardianPhone(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="guardian-email">Email</Label>
                  <Input
                    id="guardian-email"
                    type="email"
                    value={guardianEmail}
                    onChange={(e) => setGuardianEmail(e.target.value)}
                  />
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="guardian-relationship">Relationship</Label>
                  <Input
                    id="guardian-relationship"
                    value={guardianRelationship}
                    onChange={(e) => setGuardianRelationship(e.target.value)}
                    placeholder="e.g. Parent, Guardian"
                  />
                </div>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Create account
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function UserRoleToggles({
  user,
  schools,
  onChanged,
}: {
  user: UserListItem;
  schools: School[];
  onChanged: () => void;
}) {
  const queryClient = useQueryClient();
  const changeFn = useServerFn(changeHubRole);
  const change = useMutation({ mutationFn: changeFn });
  const [error, setError] = useState<string | null>(null);
  const school = useMemo(() => schools.find((s) => s.id === user.schoolId), [schools, user.schoolId]);

  const toggle = async (role: HubRole, assigned: boolean) => {
    setError(null);
    try {
      await change.mutateAsync({
        data: { userId: user.id, role, action: assigned ? "remove" : "assign" },
      });
      await queryClient.invalidateQueries({ queryKey: ["hub-users"] });
      onChanged();
    } catch (error) {
      setError(error instanceof Error ? error.message : "Unable to update role.");
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {ROLES.map(({ value, label }) => {
          const assigned = user.roles.includes(value);
          return (
            <label
              key={value}
              className="inline-flex items-center gap-2 rounded-full border border-cocoa/10 bg-background px-3 py-1.5 text-sm"
            >
              <Checkbox
                checked={assigned}
                onCheckedChange={() => toggle(value, assigned)}
                disabled={change.isPending}
                aria-label={`${assigned ? "Remove" : "Assign"} ${label} role`}
              />
              <span className={assigned ? "font-medium" : "text-muted-foreground"}>{label}</span>
            </label>
          );
        })}
      </div>
      {error && <p className="text-xs text-destructive">{error}</p>}
      <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
        {user.phone && (
          <span className="inline-flex items-center gap-1">
            <Phone className="h-3 w-3" />
            {user.phone}
          </span>
        )}
        {school && (
          <span className="inline-flex items-center gap-1">
            <School className="h-3 w-3" />
            {school.name}
          </span>
        )}
        <span>Joined {formatDate(user.createdAt)}</span>
      </div>
    </div>
  );
}

function UserRow({
  user,
  schools,
  onChanged,
}: {
  user: UserListItem;
  schools: School[];
  onChanged: () => void;
}) {
  const school = useMemo(() => schools.find((s) => s.id === user.schoolId), [schools, user.schoolId]);

  return (
    <TableRow>
      <TableCell>
        <div className="font-medium">{user.fullName || "—"}</div>
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <Mail className="h-3 w-3" />
          {user.email}
        </div>
      </TableCell>
      <TableCell>
        <div className="flex flex-wrap gap-1">
          {user.roles.length === 0 && <span className="text-xs text-muted-foreground">No roles</span>}
          {user.roles.map((role) => (
            <Badge key={role} className={roleBadgeColor(role)}>
              {role}
            </Badge>
          ))}
        </div>
      </TableCell>
      <TableCell className="text-sm text-muted-foreground">
        {school?.name || "—"}
        {school?.county && <span className="block text-xs">{school.county}</span>}
      </TableCell>
      <TableCell className="text-sm text-muted-foreground">{formatDate(user.createdAt)}</TableCell>
      <TableCell>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="ghost" size="sm">
              Manage roles
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Manage roles</DialogTitle>
              <DialogDescription>
                {user.fullName || user.email} — toggle roles to assign or remove them.
              </DialogDescription>
            </DialogHeader>
            <UserRoleToggles user={user} schools={schools} onChanged={onChanged} />
          </DialogContent>
        </Dialog>
      </TableCell>
    </TableRow>
  );
}

function UserCard({
  user,
  schools,
  onChanged,
}: {
  user: UserListItem;
  schools: School[];
  onChanged: () => void;
}) {
  const school = useMemo(() => schools.find((s) => s.id === user.schoolId), [schools, user.schoolId]);

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base">{user.fullName || "—"}</CardTitle>
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <Mail className="h-3 w-3" />
          {user.email}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-wrap gap-1">
          {user.roles.length === 0 && <span className="text-xs text-muted-foreground">No roles</span>}
          {user.roles.map((role) => (
            <Badge key={role} className={roleBadgeColor(role)}>
              {role}
            </Badge>
          ))}
        </div>
        <div className="grid gap-1 text-sm text-muted-foreground">
          {user.phone && (
            <span className="inline-flex items-center gap-1">
              <Phone className="h-3.5 w-3.5" />
              {user.phone}
            </span>
          )}
          {school && (
            <span className="inline-flex items-center gap-1">
              <School className="h-3.5 w-3.5" />
              {school.name}
              {school.county && `, ${school.county}`}
            </span>
          )}
          <span>Joined {formatDate(user.createdAt)}</span>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline" size="sm" className="w-full">
              Manage roles
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Manage roles</DialogTitle>
              <DialogDescription>
                {user.fullName || user.email} — toggle roles to assign or remove them.
              </DialogDescription>
            </DialogHeader>
            <UserRoleToggles user={user} schools={schools} onChanged={onChanged} />
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  );
}

function UsersTab({ schools }: { schools: School[] }) {
  const [page, setPage] = useState(1);
  const listFn = useServerFn(listHubUsers);
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["hub-users", page],
    queryFn: () => listFn({ data: { page, pageSize: PAGE_SIZE } }),
  });

  const users = data?.users ?? [];
  const hasMore = data?.hasMore ?? false;

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold">Hub users</h2>
          <p className="text-sm text-muted-foreground">Create accounts and manage access roles.</p>
        </div>
        <CreateUserDialog schools={schools} onCreated={refetch} />
      </div>

      {isLoading && <p className="text-sm text-muted-foreground">Loading users…</p>}
      {error && (
        <div className="rounded-lg bg-destructive/10 px-4 py-3 text-sm text-destructive">
          Unable to load users. <Button variant="link" size="sm" onClick={() => refetch()}>Retry</Button>
        </div>
      )}

      {/* Desktop table */}
      <div className="hidden rounded-lg border border-cocoa/10 bg-background md:block">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>User</TableHead>
              <TableHead>Roles</TableHead>
              <TableHead>School</TableHead>
              <TableHead>Joined</TableHead>
              <TableHead className="w-[140px]">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((user) => (
              <UserRow key={user.id} user={user} schools={schools} onChanged={refetch} />
            ))}
            {users.length === 0 && !isLoading && (
              <TableRow>
                <TableCell colSpan={5} className="text-center text-muted-foreground">
                  No users found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Mobile cards */}
      <div className="grid gap-4 md:hidden">
        {users.map((user) => (
          <UserCard key={user.id} user={user} schools={schools} onChanged={refetch} />
        ))}
        {users.length === 0 && !isLoading && (
          <p className="text-center text-sm text-muted-foreground">No users found.</p>
        )}
      </div>

      <div className="flex items-center justify-between">
        <Button variant="outline" size="sm" onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page <= 1}>
          <ChevronLeft className="mr-1 h-4 w-4" />
          Previous
        </Button>
        <span className="text-sm text-muted-foreground">Page {page}</span>
        <Button variant="outline" size="sm" onClick={() => setPage((p) => p + 1)} disabled={!hasMore}>
          Next
          <ChevronRight className="ml-1 h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

function SchoolFormDialog({
  schools,
  editing,
  onSaved,
}: {
  schools: School[];
  editing?: School;
  onSaved: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [feedback, setFeedback] = useState<Feedback>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const createFn = useServerFn(createHubSchool);
  const updateFn = useServerFn(updateHubSchool);
  const create = useMutation({ mutationFn: createFn });
  const update = useMutation({ mutationFn: updateFn });

  const [name, setName] = useState(editing?.name ?? "");
  const [county, setCounty] = useState(editing?.county ?? "");

  const handleOpenChange = (next: boolean) => {
    setOpen(next);
    if (!next) {
      setName(editing?.name ?? "");
      setCounty(editing?.county ?? "");
      setFeedback(null);
    }
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setFeedback(null);

    if (!name.trim()) {
      setFeedback({ tone: "error", message: "School name is required." });
      return;
    }

    setIsSubmitting(true);
    try {
      if (editing) {
        await update.mutateAsync({ data: { id: editing.id, name: name.trim(), county: county.trim() } });
      } else {
        await create.mutateAsync({ data: { name: name.trim(), county: county.trim() } });
      }
      setFeedback({ tone: "success", message: editing ? "School updated." : "School added." });
      onSaved();
      setTimeout(() => setOpen(false), 700);
    } catch (error) {
      setFeedback({
        tone: "error",
        message: error instanceof Error ? error.message : "Unable to save school.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        {editing ? (
          <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
            <Pencil className="mr-2 h-4 w-4" />
            Edit
          </DropdownMenuItem>
        ) : (
          <Button size="sm">
            <Plus className="mr-2 h-4 w-4" />
            Add school
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{editing ? "Edit school" : "Add school"}</DialogTitle>
          <DialogDescription>Manage schools that can be linked to user profiles.</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <FeedbackAlert feedback={feedback} />
          <div className="space-y-2">
            <Label htmlFor={`school-name-${editing?.id ?? "new"}`}>School name</Label>
            <Input
              id={`school-name-${editing?.id ?? "new"}`}
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor={`school-county-${editing?.id ?? "new"}`}>County (optional)</Label>
            <Input
              id={`school-county-${editing?.id ?? "new"}`}
              value={county}
              onChange={(e) => setCounty(e.target.value)}
            />
          </div>
          <DialogFooter>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {editing ? "Save changes" : "Add school"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function SchoolActions({
  school,
  schools,
  onSaved,
}: {
  school: School;
  schools: School[];
  onSaved: () => void;
}) {
  const deleteFn = useServerFn(deleteHubSchool);
  const deleteMutation = useMutation({ mutationFn: deleteFn });
  const [feedback, setFeedback] = useState<Feedback>(null);

  const handleDelete = async () => {
    setFeedback(null);
    try {
      await deleteMutation.mutateAsync({ data: { id: school.id } });
      onSaved();
    } catch (error) {
      setFeedback({
        tone: "error",
        message: error instanceof Error ? error.message : "Unable to delete school.",
      });
    }
  };

  return (
    <div className="flex items-center gap-2">
      <FeedbackAlert feedback={feedback} />
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <MoreHorizontal className="h-4 w-4" />
            <span className="sr-only">Open menu</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <SchoolFormDialog schools={schools} editing={school} onSaved={onSaved} />
          <DropdownMenuItem
            className="text-destructive focus:text-destructive"
            disabled={deleteMutation.isPending}
            onClick={handleDelete}
          >
            <Trash2 className="mr-2 h-4 w-4" />
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

function SchoolRow({
  school,
  schools,
  onSaved,
}: {
  school: School;
  schools: School[];
  onSaved: () => void;
}) {
  return (
    <TableRow>
      <TableCell className="font-medium">{school.name}</TableCell>
      <TableCell className="text-muted-foreground">{school.county || "—"}</TableCell>
      <TableCell className="text-right">
        <SchoolActions school={school} schools={schools} onSaved={onSaved} />
      </TableCell>
    </TableRow>
  );
}

function SchoolCard({
  school,
  schools,
  onSaved,
}: {
  school: School;
  schools: School[];
  onSaved: () => void;
}) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <CardTitle className="text-base">{school.name}</CardTitle>
          <SchoolActions school={school} schools={schools} onSaved={onSaved} />
        </div>
        {school.county && <p className="text-xs text-muted-foreground">{school.county}</p>}
      </CardHeader>
    </Card>
  );
}

function SchoolsTab({ schools, refetch }: { schools: School[]; refetch: () => void }) {
  const [feedback, setFeedback] = useState<Feedback>(null);

  const handleSaved = () => {
    setFeedback({ tone: "success", message: "Schools updated." });
    refetch();
    setTimeout(() => setFeedback(null), 3000);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold">Schools</h2>
          <p className="text-sm text-muted-foreground">Manage schools for learner and tutor profiles.</p>
        </div>
        <SchoolFormDialog schools={schools} onSaved={handleSaved} />
      </div>

      <FeedbackAlert feedback={feedback} />

      {/* Desktop table */}
      <div className="hidden rounded-lg border border-cocoa/10 bg-background md:block">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>School</TableHead>
              <TableHead>County</TableHead>
              <TableHead className="w-[100px] text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {schools.map((school) => (
              <SchoolRow key={school.id} school={school} schools={schools} onSaved={handleSaved} />
            ))}
            {schools.length === 0 && (
              <TableRow>
                <TableCell colSpan={3} className="text-center text-muted-foreground">
                  No schools yet.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Mobile cards */}
      <div className="grid gap-4 md:hidden">
        {schools.map((school) => (
          <SchoolCard key={school.id} school={school} schools={schools} onSaved={handleSaved} />
        ))}
        {schools.length === 0 && <p className="text-center text-sm text-muted-foreground">No schools yet.</p>}
      </div>
    </div>
  );
}

export function AdminDashboard() {
  const listFn = useServerFn(listHubUsers);
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["hub-users", 1],
    queryFn: () => listFn({ data: { page: 1, pageSize: PAGE_SIZE } }),
    staleTime: 0,
  });

  const schools = data?.schools ?? [];

  return (
    <HubShell signedIn>
      <section className="site-container py-10 sm:py-14 lg:py-20">
        <div className="mx-auto max-w-6xl space-y-8">
          <div className="relative overflow-hidden rounded-[2rem] bg-cocoa px-6 py-12 text-warm-ivory shadow-xl shadow-cocoa/10 sm:px-12 sm:py-16 lg:px-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-20 h-56 w-56 rounded-full border border-golden-yellow/25"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-4 -top-12 h-40 w-40 rounded-full border border-antique-gold/30"
            />
            <p className="relative text-xs font-semibold uppercase tracking-[0.18em] text-golden-yellow">
              Administrator access
            </p>
            <h1 className="relative mt-5 text-4xl font-semibold leading-tight sm:text-5xl">
              Learning Hub admin
            </h1>
            <p className="relative mt-5 max-w-2xl text-base leading-7 text-warm-ivory/80 sm:text-lg">
              Manage users, roles, and schools from one place.
            </p>
          </div>

          {isLoading && <p className="text-sm text-muted-foreground">Loading…</p>}
          {error && (
            <div className="rounded-lg bg-destructive/10 px-4 py-3 text-sm text-destructive">
              Unable to load admin data.{" "}
              <Button variant="link" size="sm" onClick={() => refetch()}>
                Retry
              </Button>
            </div>
          )}

          {!isLoading && !error && (
            <Tabs defaultValue="users" className="w-full">
              <TabsList className="grid w-full max-w-md grid-cols-2">
                <TabsTrigger value="users">
                  <Users className="mr-2 h-4 w-4" />
                  Users
                </TabsTrigger>
                <TabsTrigger value="schools">
                  <Building2 className="mr-2 h-4 w-4" />
                  Schools
                </TabsTrigger>
              </TabsList>
              <TabsContent value="users" className="pt-4">
                <UsersTab schools={schools} />
              </TabsContent>
              <TabsContent value="schools" className="pt-4">
                <SchoolsTab schools={schools} refetch={refetch} />
              </TabsContent>
            </Tabs>
          )}
        </div>
      </section>
    </HubShell>
  );
}
