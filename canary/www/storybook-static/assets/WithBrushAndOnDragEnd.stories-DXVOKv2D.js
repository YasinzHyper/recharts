import{R as t}from"./iframe-BOWF0YJd.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-y3g5f3kP.js";import{B as p}from"./BarChart-jH4EqHur.js";import{X as l}from"./XAxis-CBxXntdJ.js";import{Y as h}from"./YAxis-D7DkaRO6.js";import{B as x}from"./Brush-BJLzxRwV.js";import{B as c}from"./Bar-Dw0n7-Ta.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D2Vdjeip.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DGA4yTjQ.js";import"./index-BIhZcRKB.js";import"./index-BDYuYbct.js";import"./RechartsWrapper-6OaautvT.js";import"./axisSelectors-BgnBlLNO.js";import"./polarAxisSelectors-BX4sx54e.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-RkPTJOgE.js";import"./index-C175IBuv.js";import"./renderedTicksSlice-B1Tb4SIL.js";import"./index-BWW7EHU0.js";import"./fillDefinitions-BO6wOpcv.js";import"./CartesianChart-BiQ3ssiu.js";import"./chartDataContext-elxmOV5B.js";import"./CategoricalChart-BnVP_vL5.js";import"./CartesianAxis-BTNmCJ1E.js";import"./tags-1ets24TJ.js";import"./Layer-LnomMGR9.js";import"./Text-aBRNBg1Q.js";import"./ZIndexLayer-BN9L0sE4.js";import"./Label-tS2MBVpr.js";import"./types-CEgTdpw8.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-HikRwyqg.js";import"./Rectangle-BjFXE91N.js";import"./useAnimationId-C9Ks0zT5.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DyrHiXed.js";import"./tooltipContext-ds9Nd08J.js";import"./ErrorBarContext-DkftwZ5q.js";import"./activeStyles-DXXivFru.js";import"./SetGraphicalItem-BuyJadcn.js";import"./getZIndexFromUnknown-D0NA9-wG.js";import"./useEffectiveDataKey-H6PRqwre.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
