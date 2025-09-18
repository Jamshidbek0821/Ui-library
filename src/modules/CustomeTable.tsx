import type { StudentType } from "@/@types/StudentType"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow,} from "@/components/ui/table"
import { useQueryClient } from "@tanstack/react-query"
import { EllipsisVertical } from "lucide-react"
import { useNavigate } from "react-router-dom"

export function CustomeTable({data}:{data:StudentType[]}) {
  const navegate = useNavigate()
  const queryClient = useQueryClient()

  function handleClickMore(id:string | undefined){
    queryClient.invalidateQueries({queryKey:['student-more']})
    navegate(`/student/${id}`)
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-[100px] text-slate-900 font-bold">ID</TableHead>
          <TableHead className="text-slate-900 font-bold">First Name</TableHead>
          <TableHead className="text-slate-900 font-bold">Last Name</TableHead>
          <TableHead className="text-right text-slate-900 font-bold">Age</TableHead>
          <TableHead className="text-right text-slate-900 font-bold">Study</TableHead>
          <TableHead className="text-right text-slate-900 font-bold">Action</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map((item, index) => (
          <TableRow key={item.id}>
            <TableCell className="font-bold text-slate-900">{index + 1}</TableCell>
            <TableCell className="text-slate-900 font-medium">{item.firstname}</TableCell>
            <TableCell className="text-slate-900 font-medium">{item.lastname}</TableCell>
            <TableCell className="text-right text-slate-900 font-medium">{item.age}</TableCell>
            <TableCell className="text-right text-slate-900 font-medium">{item.study}</TableCell>
            <TableCell className="text-right text-slate-900 font-medium">
              <Button onClick={() => handleClickMore(item.id)} className="bg-slate-900 cursor-pointer" size={"sm"}><EllipsisVertical /></Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
