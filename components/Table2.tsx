import React from "react";
import { View, StyleSheet } from "react-native";
import { Table, Row, Rows } from "react-native-table-component";

const Table2 = () => {
   const tableHead = [" 1 ", "Cartons","One-time" ];
   const tableData = [
      ["2", " Units", "Monthly"],
      
   ];
   const tableData2 = [
  
    ["3",  "", "Weekly"],
   
 ];
 const tableData3 = [
  
  ["4",  "", "Yearly"],
 
];

   return (
      <View style={styles.container}>
         <Table borderStyle={styles.border}>
            <Row data={tableHead} style={styles.head} textStyle={styles.headText} />
            <Rows data={tableData} style={styles.rows} textStyle={styles.cellText} />
            <Rows data={tableData2} style={styles.rows} textStyle={styles.cellText2} />
            <Rows data={tableData3} style={styles.rows} textStyle={styles.cellText3} />
         </Table>
         
      </View>
   );
};

const styles = StyleSheet.create({
   container: { flex: 1, backgroundColor: "white", top:10 },
   border: {  },
   head: { height: 40, backgroundColor: "white", borderBottomWidth:1, borderColor:'#BEBEBE', borderTopWidth:1 },
   headText: { textAlign: "center", fontWeight: "bold" , fontSize:16, color:'#000000'},
   cellText: { textAlign: "center", color:'#5A5A5A', fontSize:14 },
   rows: { height: 40 },
   cellText2:{textAlign: "center", color:'#B6B6B6', fontSize:12},
   cellText3: {textAlign: "center", color:'#B6B6B6', fontSize:10}
});

export default Table2;
