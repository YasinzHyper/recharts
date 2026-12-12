import{r as p,R as t}from"./iframe-CcEePqSu.js";import{L as m}from"./LineChart-qpxCWpeQ.js";import{R as s}from"./zIndexSlice-C_VyNKnN.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-5veKluJo.js";import{X as d}from"./XAxis-rRwyNQ8k.js";import{Y as y}from"./YAxis-CRh5SOhM.js";import{L as u}from"./Legend-agy-3HU5.js";import{L as h}from"./Line-D9EMeGmR.js";import{T as g}from"./Tooltip-B7ZzRSei.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-C2szdA75.js";import"./resolveDefaultProps-COkVuhRE.js";import"./get-DkFe6FfX.js";import"./axisSelectors-WKPhvu9q.js";import"./redux-toolkit.esm-B2RNezjQ.js";import"./index-AuIt7XIe.js";import"./index-Ba1c99Yz.js";import"./polarAxisSelectors-jJ0ntdA2.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-sXFhK9tK.js";import"./index-CNpne7Tv.js";import"./renderedTicksSlice-VcgoBlkJ.js";import"./index-COuUats9.js";import"./fillDefinitions-BWz_jbDo.js";import"./CartesianChart-Dmso4iTL.js";import"./chartDataContext-D8I0Tk-b.js";import"./CategoricalChart-BQ-hdDnw.js";import"./CartesianAxis-CX90X9l2.js";import"./tags-1ets24TJ.js";import"./Layer-BigZplfN.js";import"./Text-BjZ7LmdH.js";import"./ZIndexLayer-G45q-AMU.js";import"./Label-BZlam6tx.js";import"./types-CgWUSjcX.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-D3qmmJ5p.js";import"./symbol-DB4szznS.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getRadiusAndStrokeWidthFromDot-C6L9i0yP.js";import"./Curve-C2A1lTYK.js";import"./step-DEGkgwe2.js";import"./useAnimationId-C_ZrBJD8.js";import"./dataEntryStyles-B5E4zvyw.js";import"./ActivePoints-DbH3Rica.js";import"./Dot-DOSUnbT6.js";import"./activeStyles-BKTY356W.js";import"./ErrorBarContext-Bi8E75tF.js";import"./SetGraphicalItem-BdRXsTk4.js";import"./ActiveShapeUtils-BAZzAa_Y.js";import"./useEffectiveDataKey-DZ7371m0.js";import"./Cross-DJjkLJkU.js";import"./Rectangle-efZFkjy9.js";import"./util-Dxo8gN5i.js";import"./Sector-kao3LMu7.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
