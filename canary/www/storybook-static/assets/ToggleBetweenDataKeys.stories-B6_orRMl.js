import{r as p,R as t}from"./iframe-DRbvObjB.js";import{L as m}from"./LineChart-D3g3ruE5.js";import{R as s}from"./zIndexSlice-bDOJXPhk.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-H0WgpQFq.js";import{X as d}from"./XAxis-Bq-j4WF8.js";import{Y as y}from"./YAxis-BCS8br5I.js";import{L as u}from"./Legend-BubxQp0p.js";import{L as h}from"./Line-BYkH4kGm.js";import{T as g}from"./Tooltip-Chhq22qw.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-D_WTvBvc.js";import"./resolveDefaultProps-Chna9_Ox.js";import"./get-DkFe6FfX.js";import"./axisSelectors-VEbOygWu.js";import"./redux-toolkit.esm-C27g7jfy.js";import"./index-Bdd3edru.js";import"./index-Dcwx0_sO.js";import"./polarAxisSelectors-BBDj6Gpt.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BUSY07Ws.js";import"./index-BKCDDqAu.js";import"./renderedTicksSlice-BJqvgGwh.js";import"./index-uvXw_Xuf.js";import"./fillDefinitions-Qz96PyY4.js";import"./CartesianChart-DFj3LCcH.js";import"./chartDataContext-BF-nZlVC.js";import"./CategoricalChart-Dfg-wQEe.js";import"./CartesianAxis-CUMi7C7H.js";import"./tags-1ets24TJ.js";import"./Layer-C3_kgvWW.js";import"./Text-C5dgdG6d.js";import"./ZIndexLayer-BqqV4vDi.js";import"./Label-DQF_cG0r.js";import"./types-BO7fdMdQ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-C3JLVYcN.js";import"./symbol-DeKa6oE6.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getRadiusAndStrokeWidthFromDot-CL3sN8y6.js";import"./Curve-BVoNJ7Nr.js";import"./step-Qxa060Cg.js";import"./useAnimationId-DF-puSff.js";import"./dataEntryStyles-B3sL185S.js";import"./ActivePoints-DF_95eHk.js";import"./Dot-BjYerd2u.js";import"./activeStyles-8fVRN6Tj.js";import"./ErrorBarContext-w2HCYuyZ.js";import"./SetGraphicalItem-PaTb8B2Y.js";import"./ActiveShapeUtils-C7sUCC_L.js";import"./useEffectiveDataKey-BCpG2ZkJ.js";import"./Cross-D8ILVvYk.js";import"./Rectangle-CSPZSn8v.js";import"./util-Dxo8gN5i.js";import"./Sector--hHcAvjA.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(n=(i=e.parameters)==null?void 0:i.docs)==null?void 0:n.source}}};export{e as ToggleBetweenDataKeys,Et as __namedExportsOrder,Ct as default};
