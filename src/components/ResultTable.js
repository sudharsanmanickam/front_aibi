import {
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
  TableContainer
} from "@mui/material";

function ResultTable({ data }) {

  if (!data || !data.columns || !data.rows) {
    return (
      <Paper
        sx={{
          mt: 3,
          p: 3,
          background: "rgba(255,255,255,0.05)",
          color: "#aaa",
          textAlign: "center",
          borderRadius: "12px"
        }}
      >
        No data to display
      </Paper>
    );
  }

  return (
    <TableContainer
      component={Paper}
      sx={{
        mt: 3,
        background: "rgba(255,255,255,0.05)",
        backdropFilter: "blur(10px)",
        borderRadius: "12px"
      }}
    >
      <Table>
        
        {/* HEADER */}
        <TableHead>
          <TableRow>
            {data.columns.map((col, index) => (
              <TableCell
                key={index}
                sx={{
                  color: "#38bdf8",
                  fontWeight: "bold",
                  borderBottom: "1px solid #444"
                }}
              >
                {col}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>

        {/* BODY */}
        <TableBody>
          {data.rows.map((row, i) => (
            <TableRow key={i}>
              {row.map((cell, j) => (
                <TableCell
                  key={j}
                  sx={{
                    color: "#fff",
                    borderBottom: "1px solid #333"
                  }}
                >
                  {cell}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>

      </Table>
    </TableContainer>
  );
}

export default ResultTable;