import{R as t}from"./iframe-odmyyXkA.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-BGa8c8vQ.js";import{B as p}from"./BarChart-CD8BRFuB.js";import{X as l}from"./XAxis-D_LE9NXN.js";import{Y as h}from"./YAxis-DAncBXX1.js";import{B as x}from"./Brush-CEgQK5ld.js";import{B as c}from"./Bar-BwUUf2sw.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CsCwOl3m.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-st-VCmV0.js";import"./index-1srybQT4.js";import"./index-CE3gbA1c.js";import"./RechartsWrapper-Dmh6BkgP.js";import"./axisSelectors-BY4MbHx5.js";import"./polarAxisSelectors-D_0Zh59T.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CpFVam3b.js";import"./index-DDfaQcMU.js";import"./renderedTicksSlice-OIAyQ9vH.js";import"./index-BtLC2Azz.js";import"./fillDefinitions-9eGEexlI.js";import"./CartesianChart-Ba8IT4Dv.js";import"./chartDataContext-Cy2OAzCj.js";import"./CategoricalChart-DSzJhKcE.js";import"./CartesianAxis-CEngS970.js";import"./tags-1ets24TJ.js";import"./Layer-D4HU0Mm8.js";import"./Text-CbgNmpzC.js";import"./ZIndexLayer-C7wkb09F.js";import"./Label-C8MMZqPe.js";import"./types-BWkqFJhF.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./zoomAnimationRegistry-Da7qaJ5-.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DVKBAOX2.js";import"./Rectangle-dI_cn6CZ.js";import"./useAnimationId-Cy7FBVNL.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Bkbgwws1.js";import"./tooltipContext-BbtBtrek.js";import"./ErrorBarContext-D8_s2xPV.js";import"./activeStyles-g7XLZhTA.js";import"./SetGraphicalItem-lzHK9JP1.js";import"./getZIndexFromUnknown-Dy-FpzPg.js";import"./useEffectiveDataKey-CE1KTdm2.js";const pt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},lt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,lt as __namedExportsOrder,pt as default};
