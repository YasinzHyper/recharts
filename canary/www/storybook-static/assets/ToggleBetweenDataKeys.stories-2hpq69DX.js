import{r as p,R as t}from"./iframe-BKpZV1b2.js";import{L as n}from"./LineChart-Bdmt8Q36.js";import{R as s}from"./zIndexSlice-CEXkvKfL.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-CGDkHcp7.js";import{X as d}from"./XAxis-DTsglH2L.js";import{Y as y}from"./YAxis-BVz1zRyC.js";import{L as u}from"./Legend-WPlyrLUU.js";import{L as h}from"./Line-xJEPSZJa.js";import{T as g}from"./Tooltip-2aUTe5Az.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CQfQd1iu.js";import"./resolveDefaultProps-D8pZNPhK.js";import"./get-DkFe6FfX.js";import"./axisSelectors-DOyrs0bx.js";import"./redux-toolkit.esm-BAVbD7-m.js";import"./index-CU7UYjo3.js";import"./index-BjrGUgUe.js";import"./viewport-B0AxLgCL.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CRj6LY-L.js";import"./index-9zLp1Hun.js";import"./renderedTicksSlice-KcxotAMG.js";import"./index-CkQZKZGE.js";import"./fillDefinitions-CN5h_Y6h.js";import"./CartesianChart-ByD1tsWp.js";import"./chartDataContext-CDeXGhJe.js";import"./CategoricalChart-cq_UaSs9.js";import"./getTicks-BFdZQeGx.js";import"./Text-D9Rz8TAz.js";import"./ZIndexLayer-vhZAA1wS.js";import"./CartesianAxis-BVkhwB-M.js";import"./tags-1ets24TJ.js";import"./Layer-Oj2fQvjr.js";import"./Label-BiCNcio4.js";import"./types-DfBAG7G0.js";import"./zoomAnimationRegistry-DjGp22l4.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-Bg4K23Ko.js";import"./symbol-BU9hquM7.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./Curve-0yjwFnBR.js";import"./step-C1qprHJH.js";import"./useAnimationId-DwyaBTCO.js";import"./dataEntryStyles-C7MBDpNx.js";import"./ActivePoints-BmZWp_OB.js";import"./Dot-Bf2HygXh.js";import"./activeStyles-e-1sdDrt.js";import"./ErrorBarContext-D4dYgIXP.js";import"./SetGraphicalItem-DZNlVwqT.js";import"./useIsDotOffScreen-DycrXX_E.js";import"./ActiveShapeUtils-YrnqdDbT.js";import"./useEffectiveDataKey-B5FmdtuO.js";import"./Cross-DSRcodVH.js";import"./Rectangle-ByKrLL5e.js";import"./util-Dxo8gN5i.js";import"./Sector-ZUCvsuOt.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: () => {
    const [dataKey, setDataKey] = useState('pv');
    return <>
        <button type="button" onClick={() => {
        if (dataKey === 'pv') {
          setDataKey('uv');
        } else {
          setDataKey('pv');
        }
      }}>
          Change Data Key
        </button>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart width={500} height={400} data={pageData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Legend />
            <Line type="monotone" dataKey={dataKey} stroke="#8884d8" activeDot={{
            r: 8
          }} />
            <Tooltip />
          </LineChart>
        </ResponsiveContainer>
      </>;
  }
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as ToggleBetweenDataKeys,xt as __namedExportsOrder,wt as default};
