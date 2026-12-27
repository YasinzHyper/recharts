import{r as p,R as t}from"./iframe-pfFaXb-B.js";import{L as n}from"./LineChart-BuA9o-w0.js";import{R as s}from"./zIndexSlice-DxHOohK1.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-DnIzK54G.js";import{X as d}from"./XAxis-D0SJFLWW.js";import{Y as y}from"./YAxis-DKbrzCEP.js";import{L as u}from"./Legend-BugRKf2a.js";import{L as h}from"./Line-DOBgfnW8.js";import{T as g}from"./Tooltip-B213JBeD.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-QaWXtzsD.js";import"./resolveDefaultProps-BgOpIhv5.js";import"./get-DkFe6FfX.js";import"./axisSelectors-D83uifTx.js";import"./redux-toolkit.esm-BEi6OsD4.js";import"./index-CEVetVr0.js";import"./index-Dr8FHHs0.js";import"./viewport-CuoDSXvv.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-S5gatU7K.js";import"./index-BRqYLPGB.js";import"./renderedTicksSlice-u7FP56AY.js";import"./index-Bav568o1.js";import"./fillDefinitions-RPiL7b9u.js";import"./CartesianChart-Dk0sso9D.js";import"./chartDataContext-D7vns0CT.js";import"./CategoricalChart-C9rNT7HF.js";import"./getTicks-6EeLaPqc.js";import"./Text-DtY5sXKE.js";import"./ZIndexLayer-BaVMP4ph.js";import"./CartesianAxis-Cmwdv9Sx.js";import"./tags-1ets24TJ.js";import"./Layer-CGOAOsGv.js";import"./Label-DfDQv7pG.js";import"./types-CHKj8se9.js";import"./zoomAnimationRegistry-FL8YPPs4.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-BZf35w02.js";import"./symbol-DRlp77aa.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./Curve-D5dQVvUi.js";import"./step-DWLU6zK8.js";import"./useAnimationId-CogPqYYD.js";import"./dataEntryStyles-BIKPef7T.js";import"./ActivePoints-7Qj3rg06.js";import"./Dot-Dj1eHJxj.js";import"./activeStyles-Df3JF5_x.js";import"./ErrorBarContext-BEkclVsP.js";import"./SetGraphicalItem-DBsa4NQr.js";import"./useIsDotOffScreen-B3sJngzs.js";import"./ActiveShapeUtils-Bg67g8DV.js";import"./useEffectiveDataKey-9fKqGhTa.js";import"./Cross-cdrEhEL7.js";import"./Rectangle-BgF7OTQ0.js";import"./util-Dxo8gN5i.js";import"./Sector-BJhIabTM.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
