import{r as p,R as t}from"./iframe-C1M3DCUp.js";import{L as m}from"./LineChart-7uja3D8k.js";import{R as s}from"./zIndexSlice-Dh3qJ-Fy.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-CpJjYU_D.js";import{X as d}from"./XAxis-W7UEM7nQ.js";import{Y as y}from"./YAxis-BvM30EjV.js";import{L as u}from"./Legend-BWvQSTOc.js";import{L as h}from"./Line-BRYh1pxk.js";import{T as g}from"./Tooltip-Xd0GqwQQ.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Br3nbNVu.js";import"./resolveDefaultProps-CXhOJQBw.js";import"./get-DkFe6FfX.js";import"./axisSelectors-DciNnxXW.js";import"./redux-toolkit.esm-Gw4ZY02_.js";import"./index-DunHibtu.js";import"./index-DPzEfhsu.js";import"./polarAxisSelectors-CB7tIuhW.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CrD9Lev1.js";import"./index-DuahfwJu.js";import"./renderedTicksSlice-B09cDpLa.js";import"./index-BUHiDChN.js";import"./fillDefinitions-Dwu1s7bA.js";import"./CartesianChart-VpbZ_LA7.js";import"./chartDataContext-yA50ly0e.js";import"./CategoricalChart-DRY0Mivt.js";import"./CartesianAxis-FUcYPZdL.js";import"./tags-1ets24TJ.js";import"./Layer-CeM8ROam.js";import"./Text-DP6bUmoK.js";import"./ZIndexLayer-DgXcg1Os.js";import"./Label-Cw43wTuR.js";import"./types-CSjZeOj5.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-CjO4mD6q.js";import"./symbol-1N9ooxLi.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./useIsDotOffScreen-D2Otvpf1.js";import"./dataEntryStyles-D_8upPt9.js";import"./Curve-Fofv6efD.js";import"./step-fUubwOZ-.js";import"./useAnimationId-DdDyYYJA.js";import"./ActivePoints-CSXDq_u7.js";import"./Dot-xQENrO1S.js";import"./activeStyles-Du5Wpy77.js";import"./ErrorBarContext-WUrL8CCH.js";import"./SetGraphicalItem-C_8I7qwQ.js";import"./ActiveShapeUtils-BJHqEmR9.js";import"./useEffectiveDataKey-CGESXvj9.js";import"./Cross-DhZg52aj.js";import"./Rectangle-MNhjiten.js";import"./util-Dxo8gN5i.js";import"./Sector-DnMPFqn5.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
