import {Workspace} from './types';
const id=(s:string)=>s;
export const demoWorkspace:Workspace={business:{name:'Meridian Precision Systems',city:'Pune, Maharashtra',industry:'Small Manufacturing'},customers:[
{id:id('c1'),name:'Deccan Precision Works — Demo',contact:'Aarav Mehta',phone:'+91 98765 41021',email:'aarav@example.demo',address:'Bhosari MIDC, Pune',totalOrders:18,totalValue:1248000,outstanding:186000,lastInteraction:'2026-09-17'},
{id:id('c2'),name:'Pioneer AutoFab — Demo',contact:'Neha Kulkarni',phone:'+91 98220 11234',email:'neha@example.demo',address:'Chakan MIDC, Pune',totalOrders:11,totalValue:786500,outstanding:92500,lastInteraction:'2026-09-16'},
{id:id('c3'),name:'Maharashtra Industrial Systems — Demo',contact:'Rohan Desai',phone:'+91 97654 77881',email:'rohan@example.demo',address:'Satara Road, Pune',totalOrders:7,totalValue:412000,outstanding:0,lastInteraction:'2026-09-12'},
{id:id('c4'),name:'Shreecraft Engineering — Demo',contact:'Ishita Shah',phone:'+91 98900 22119',email:'ishita@example.demo',address:'Talegaon, Pune',totalOrders:5,totalValue:258000,outstanding:47000,lastInteraction:'2026-09-11'}],products:[
{id:id('p1'),name:'Precision Mounting Bracket',sku:'PMB-104',category:'Fabricated Parts',quantity:42,minQuantity:50,unit:'pcs',purchasePrice:210,sellingPrice:385,supplier:'Deccan Metal Supply — Demo'},
{id:id('p2'),name:'CNC Spacer Ring',sku:'CSR-220',category:'Machined Parts',quantity:180,minQuantity:80,unit:'pcs',purchasePrice:72,sellingPrice:145,supplier:'Apex Raw Materials — Demo'},
{id:id('p3'),name:'Safety Guard Assembly',sku:'SGA-315',category:'Assemblies',quantity:14,minQuantity:20,unit:'pcs',purchasePrice:860,sellingPrice:1480,supplier:'Pioneer Industrial Supply — Demo'},
{id:id('p4'),name:'Stainless Clamp 40mm',sku:'SCL-040',category:'Hardware',quantity:0,minQuantity:30,unit:'pcs',purchasePrice:42,sellingPrice:90,supplier:'Deccan Metal Supply — Demo'}],orders:[
{id:'o1',orderNo:'ORD-1048',customerId:'c1',customer:'Deccan Precision Works — Demo',productId:'p1',product:'Precision Mounting Bracket',quantity:120,price:385,total:46200,orderDate:'2026-09-16',deliveryDate:'2026-09-22',status:'In Production'},
{id:'o2',orderNo:'ORD-1047',customerId:'c2',customer:'Pioneer AutoFab — Demo',productId:'p3',product:'Safety Guard Assembly',quantity:25,price:1480,total:37000,orderDate:'2026-09-15',deliveryDate:'2026-09-20',status:'Ready'},
{id:'o3',orderNo:'ORD-1046',customerId:'c4',customer:'Shreecraft Engineering — Demo',productId:'p2',product:'CNC Spacer Ring',quantity:300,price:145,total:43500,orderDate:'2026-09-14',deliveryDate:'2026-09-19',status:'Confirmed'},
{id:'o4',orderNo:'ORD-1045',customerId:'c3',customer:'Maharashtra Industrial Systems — Demo',productId:'p2',product:'CNC Spacer Ring',quantity:200,price:145,total:29000,orderDate:'2026-09-10',deliveryDate:'2026-09-15',status:'Completed'},
{id:'o5',orderNo:'ORD-1044',customerId:'c1',customer:'Deccan Precision Works — Demo',productId:'p3',product:'Safety Guard Assembly',quantity:15,price:1480,total:22200,orderDate:'2026-09-08',deliveryDate:'2026-09-12',status:'Dispatched'}],payments:[
{id:'pay1',customerId:'c1',customer:'Deccan Precision Works — Demo',orderNo:'ORD-1048',amount:46200,paid:0,remaining:46200,dueDate:'2026-09-25',status:'Pending'},
{id:'pay2',customerId:'c2',customer:'Pioneer AutoFab — Demo',orderNo:'ORD-1047',amount:37000,paid:15000,remaining:22000,dueDate:'2026-09-18',status:'Overdue'},
{id:'pay3',customerId:'c4',customer:'Shreecraft Engineering — Demo',orderNo:'ORD-1046',amount:43500,paid:0,remaining:43500,dueDate:'2026-09-19',status:'Pending'},
{id:'pay4',customerId:'c3',customer:'Maharashtra Industrial Systems — Demo',orderNo:'ORD-1045',amount:29000,paid:29000,remaining:0,dueDate:'2026-09-16',status:'Paid'}],suppliers:[
{id:'s1',name:'Deccan Metal Supply — Demo',contact:'Vikram Joshi',phone:'+91 98100 44552',email:'vikram@example.demo',materials:'Steel sheets, clamps',outstanding:68000,lastOrder:'2026-09-13'},
{id:'s2',name:'Apex Raw Materials — Demo',contact:'Maya Patil',phone:'+91 98231 55321',email:'maya@example.demo',materials:'SS rings, billets',outstanding:24500,lastOrder:'2026-09-09'},
{id:'s3',name:'Pioneer Industrial Supply — Demo',contact:'Kabir Rao',phone:'+91 98901 66543',email:'kabir@example.demo',materials:'Safety assembly components',outstanding:0,lastOrder:'2026-09-05'}],tasks:[
{id:'t1',title:'Follow up overdue invoice',customer:'Pioneer AutoFab — Demo',orderNo:'ORD-1047',dueDate:'2026-09-18',priority:'High',status:'Pending'},
{id:'t2',title:'Confirm dispatch slot',customer:'Deccan Precision Works — Demo',orderNo:'ORD-1048',dueDate:'2026-09-19',priority:'Medium',status:'In Progress'},
{id:'t3',title:'Send quotation revision',customer:'Shreecraft Engineering — Demo',orderNo:'ORD-1046',dueDate:'2026-09-20',priority:'Low',status:'Pending'}],documents:[
{id:'d1',name:'Meridian Capability Profile.pdf',category:'Company',size:'1.8 MB',uploaded:'2026-09-10'},
{id:'d2',name:'ORD-1047 Purchase Order.pdf',category:'Order',size:'420 KB',uploaded:'2026-09-15'},
{id:'d3',name:'September Price List.xlsx',category:'Pricing',size:'92 KB',uploaded:'2026-09-01'}],notifications:[
{id:'n1',title:'Payment overdue',body:'Pioneer AutoFab — Demo has ₹22,000 remaining on ORD-1047.',kind:'Payment',read:false,created:'2026-09-18'},
{id:'n2',title:'Low stock',body:'Precision Mounting Bracket is below minimum stock.',kind:'Stock',read:false,created:'2026-09-18'},
{id:'n3',title:'Task due today',body:'Follow up overdue invoice for Pioneer AutoFab — Demo.',kind:'Task',read:false,created:'2026-09-18'}]};
