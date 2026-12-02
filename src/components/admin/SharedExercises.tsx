'use client';

import { useCallback, useEffect, useState } from 'react';
import { Pencil, Plus, RefreshCw, Search, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group';
import { Skeleton } from '@/components/ui/skeleton';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { cn } from '@/lib/utils';
import { confirmDialog } from '../Confirm';
import { adminApi, shortDate, type AdminSharedExercise } from './api';
import { AdminExerciseForm } from './CatalogForms';

/**
 * Exercises people created, shared so others can find them (exercise_catalog),
 * plus ones an admin adds here. Add one, fix one, or remove a wrong or rude
 * one: it leaves the shared list; people who already added it keep their own
 * copy. The built-in exercises aren't listed here.
 */
export function AdminSharedExercises() {
  const [rows, setRows] = useState<AdminSharedExercise[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState('');
  const [search, setSearch] = useState('');
  /** The add / edit form: null = closed, 'new' = add, else the row. */
  const [form, setForm] = useState<AdminSharedExercise | 'new' | null>(null);

  useEffect(() => {
    const t = setTimeout(() => setSearch(query), 350);
    return () => clearTimeout(t);
  }, [query]);

  const load = useCallback(async () => {
    setLoading(true);
    const res = await adminApi.sharedExercises(search);
    setLoading(false);
    setError(res.error);
    if (res.data) setRows(res.data);
  }, [search]);

  useEffect(() => {
    setRows(null);
    void load();
  }, [load]);

  const remove = async (x: AdminSharedExercise) => {
    const ok = await confirmDialog({
      title: `Remove “${x.name}”?`,
      message: 'It disappears from search for everyone. People who already added it keep theirs.',
      confirmLabel: 'Remove',
      danger: true,
    });
    if (!ok) return;
    const res = await adminApi.deleteSharedExercise(x.id);
    if (res.error) return void toast.error(res.error);
    setRows((r) => r?.filter((y) => y.id !== x.id) ?? r);
    toast.success('Exercise removed from the shared list');
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <InputGroup className="h-9 sm:max-w-xs">
          <InputGroupInput placeholder="Search exercises" aria-label="Search shared exercises" value={query} onChange={(e) => setQuery(e.target.value)} />
          <InputGroupAddon>
            <Search />
          </InputGroupAddon>
        </InputGroup>
        <p className="text-sm text-muted-foreground">{rows ? `${rows.length} shared` : ''}</p>
        <div className="flex gap-2 sm:ml-auto">
          <Button variant="outline" size="sm" onClick={() => void load()} disabled={loading}>
            <RefreshCw className={cn(loading && 'animate-spin')} /> Refresh
          </Button>
          <Button size="sm" onClick={() => setForm('new')}>
            <Plus /> Add exercise
          </Button>
        </div>
      </div>

      {error && <p className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">{error}</p>}

      <Card className="gap-0 overflow-hidden py-0">
        <Table className="table-fixed">
          <TableHeader>
            <TableRow className="bg-muted/40 hover:bg-muted/40">
              <TableHead className="pl-4">Exercise</TableHead>
              <TableHead className="hidden w-48 lg:table-cell">Added by</TableHead>
              <TableHead className="w-20 text-right">Used by</TableHead>
              <TableHead className="w-20 pr-2" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows === null
              ? [0, 1, 2].map((i) => (
                  <TableRow key={i}>
                    <TableCell colSpan={4} className="px-4">
                      <Skeleton className="h-9 w-full" />
                    </TableCell>
                  </TableRow>
                ))
              : rows.map((x) => (
                  <TableRow key={x.id}>
                    <TableCell className="pl-4">
                      <p className="flex min-w-0 items-center gap-1.5 font-medium">
                        <span className="truncate">{x.name}</span>
                        <Badge variant="outline" className="h-5 shrink-0 px-1.5 text-[10px]">
                          {x.muscle}
                        </Badge>
                      </p>
                      <p className="truncate text-xs text-muted-foreground">
                        {x.equipment} · {shortDate(x.created_at)}
                      </p>
                    </TableCell>
                    <TableCell className="hidden truncate text-xs text-muted-foreground lg:table-cell">{x.added_by ?? 'Deleted account'}</TableCell>
                    <TableCell className="text-right tabular">{x.users}</TableCell>
                    <TableCell className="pr-2 text-right whitespace-nowrap">
                      <Button variant="ghost" size="icon-sm" className="text-muted-foreground" aria-label={`Edit ${x.name}`} onClick={() => setForm(x)}>
                        <Pencil />
                      </Button>
                      <Button variant="ghost" size="icon-sm" className="text-muted-foreground hover:text-destructive" aria-label={`Remove ${x.name}`} onClick={() => void remove(x)}>
                        <Trash2 />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
          </TableBody>
        </Table>
        {rows && rows.length === 0 && (
          <p className="p-6 text-center text-sm text-muted-foreground">No shared exercises yet. Add one, or they appear when people create exercises.</p>
        )}
      </Card>

      {form && (
        <AdminExerciseForm
          row={form === 'new' ? null : form}
          onClose={() => setForm(null)}
          onSaved={() => {
            setForm(null);
            void load();
          }}
        />
      )}
    </div>
  );
}
