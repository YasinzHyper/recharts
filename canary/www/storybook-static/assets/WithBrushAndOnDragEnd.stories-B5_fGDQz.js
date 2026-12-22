import{R as t}from"./iframe-BwxvmasO.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-OeoehqgX.js";import{B as p}from"./BarChart-DnSXj594.js";import{X as l}from"./XAxis-BE3XbI2t.js";import{Y as h}from"./YAxis-DhmFSBg4.js";import{B as x}from"./Brush-l49S9jQ4.js";import{B as c}from"./Bar-DorLjWTd.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CSLOXKWX.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BBiklDFK.js";import"./index-BhDrJ4K3.js";import"./index-BL-z77cI.js";import"./RechartsWrapper-5BbnX7px.js";import"./axisSelectors-BJvmYUuP.js";import"./polarAxisSelectors-DD75-Mzh.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Di7gJeAy.js";import"./index-C3Ung9a5.js";import"./renderedTicksSlice-DoxxjD6a.js";import"./index-C8uSausM.js";import"./fillDefinitions-Bu4UiI3a.js";import"./CartesianChart-B31uQ8c8.js";import"./chartDataContext-FQ3vTSri.js";import"./CategoricalChart-MgyvOtv8.js";import"./CartesianAxis-Cd_oZKbl.js";import"./tags-1ets24TJ.js";import"./Layer-SKlGMdyM.js";import"./Text-BlS1f3Tv.js";import"./ZIndexLayer-CW1pZUa9.js";import"./Label-BW4W5TrR.js";import"./types-CYNM6gIW.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CKwCDeMV.js";import"./Rectangle-Biah5BBS.js";import"./useAnimationId-B4wb4ruk.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CRkNUe-Q.js";import"./tooltipContext-D7PXR7vi.js";import"./ErrorBarContext-Aw4ut3Zt.js";import"./activeStyles-SH6DOaRh.js";import"./SetGraphicalItem-CzQzu6b3.js";import"./getZIndexFromUnknown-C_SJZcbL.js";import"./useEffectiveDataKey-DHTNAmJD.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: () => {
    const [dragIndexes, setDragIndexes] = React.useState<BrushStartEndIndex>({
      startIndex: 0,
      endIndex: dateWithValueData.length - 1
    });
    return (
      // Calc compensates for the text above the chart
      <div style={{
        width: '100%',
        height: 'calc(100% - 84px)'
      }}>
        <div>
          Start index:
          {dragIndexes.startIndex}
        </div>
        <div>
          End index:
          {dragIndexes.endIndex}
        </div>
        <ResponsiveContainer>
          <BarChart data={dateWithValueData}>
            <XAxis dataKey="value" />
            <YAxis />
            <Brush dataKey="name" height={30} onDragEnd={indexes => {
              setDragIndexes(indexes as BrushStartEndIndex);
            }} />
            <Bar dataKey="value" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    );
  }
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,st as __namedExportsOrder,mt as default};
