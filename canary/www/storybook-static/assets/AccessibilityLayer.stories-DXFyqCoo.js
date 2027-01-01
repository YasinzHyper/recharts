import{r as A,R as t}from"./iframe-BKpZV1b2.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-BiM_V2B8.js";import{C as l}from"./ComposedChart-D4xfl0Zf.js";import{A as E}from"./AreaChart-COscr5cl.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-CGDkHcp7.js";import{X as g}from"./XAxis-DTsglH2L.js";import{Y as h}from"./YAxis-BVz1zRyC.js";import{A as a}from"./Area-B5xsRgAN.js";import{T as u}from"./Tooltip-2aUTe5Az.js";import{R as k}from"./zIndexSlice-CEXkvKfL.js";import{L as v}from"./Legend-WPlyrLUU.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CQfQd1iu.js";import"./resolveDefaultProps-D8pZNPhK.js";import"./get-DkFe6FfX.js";import"./axisSelectors-DOyrs0bx.js";import"./redux-toolkit.esm-BAVbD7-m.js";import"./index-CU7UYjo3.js";import"./index-BjrGUgUe.js";import"./viewport-B0AxLgCL.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CRj6LY-L.js";import"./index-9zLp1Hun.js";import"./renderedTicksSlice-KcxotAMG.js";import"./index-CkQZKZGE.js";import"./fillDefinitions-CN5h_Y6h.js";import"./CartesianChart-ByD1tsWp.js";import"./chartDataContext-CDeXGhJe.js";import"./CategoricalChart-cq_UaSs9.js";import"./getTicks-BFdZQeGx.js";import"./Text-D9Rz8TAz.js";import"./ZIndexLayer-vhZAA1wS.js";import"./CartesianAxis-BVkhwB-M.js";import"./tags-1ets24TJ.js";import"./Layer-Oj2fQvjr.js";import"./Label-BiCNcio4.js";import"./types-DfBAG7G0.js";import"./zoomAnimationRegistry-DjGp22l4.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./dataEntryStyles-C7MBDpNx.js";import"./ActivePoints-BmZWp_OB.js";import"./Dot-Bf2HygXh.js";import"./Symbols-Bg4K23Ko.js";import"./symbol-BU9hquM7.js";import"./path-BBMZd4YL.js";import"./activeStyles-e-1sdDrt.js";import"./useAnimationId-DwyaBTCO.js";import"./SetGraphicalItem-DZNlVwqT.js";import"./useIsDotOffScreen-DycrXX_E.js";import"./ActiveShapeUtils-YrnqdDbT.js";import"./Curve-0yjwFnBR.js";import"./step-C1qprHJH.js";import"./useEffectiveDataKey-B5FmdtuO.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DSRcodVH.js";import"./Rectangle-ByKrLL5e.js";import"./util-Dxo8gN5i.js";import"./Sector-ZUCvsuOt.js";const Dt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Ft=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <ResponsiveContainer width="100%" height={300}>
        <ComposedChart margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }} data={pageData}>
          <Area isAnimationActive={false} dataKey="uv" {...args} />
          {/* All further components are added to show the interaction with the Area properties */}
          <Legend />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  args: getStoryArgsFromArgsTypesObject(ComposedChartArgs),
  parameters: {
    docs: {
      description: {
        story: 'You can tab to this chart. From there, you can use the arrow keys to navigate along the chart.'
      }
    }
  }
}`,...(m=(i=r.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};var s,p,c;o.parameters={...o.parameters,docs:{...(s=o.parameters)==null?void 0:s.docs,source:{originalSource:`{
  render: () => {
    const [toggle, setToggle] = useState(true);
    return <div>
        <button type="button" onClick={() => setToggle(!toggle)}>
          Toggle Tooltip
        </button>

        <AreaChart width={500} height={400} data={pageData} margin={{
        top: 10,
        right: 30,
        left: 0,
        bottom: 0
      }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Area type="monotone" dataKey="uv" stackId="1" stroke="#8884d8" fill="#8884d8" />
          <Area type="monotone" dataKey="pv" stackId="1" stroke="#82ca9d" fill="#82ca9d" />
          <Area type="monotone" dataKey="amt" stackId="1" stroke="#ffc658" fill="#ffc658" />
          {toggle && <Tooltip />}
        </AreaChart>
      </div>;
  },
  args: {}
}`,...(c=(p=o.parameters)==null?void 0:p.docs)==null?void 0:c.source}}};export{o as AccessibleWithButton,r as AreaChartWithAccessibilityLayer,Ft as __namedExportsOrder,Dt as default};
