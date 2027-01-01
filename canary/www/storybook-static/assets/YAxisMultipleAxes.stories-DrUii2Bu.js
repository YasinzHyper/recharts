import{R as t}from"./iframe-BKpZV1b2.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-BVz1zRyC.js";import{R as l}from"./zIndexSlice-CEXkvKfL.js";import{C as x}from"./ComposedChart-D4xfl0Zf.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DEHwbg59.js";import{L as a}from"./Line-xJEPSZJa.js";import{X as c}from"./XAxis-DTsglH2L.js";import{T as g}from"./Tooltip-2aUTe5Az.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D8pZNPhK.js";import"./get-DkFe6FfX.js";import"./Label-BiCNcio4.js";import"./Text-D9Rz8TAz.js";import"./ZIndexLayer-vhZAA1wS.js";import"./index-CU7UYjo3.js";import"./index-BjrGUgUe.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-B0AxLgCL.js";import"./redux-toolkit.esm-BAVbD7-m.js";import"./zoomAnimationRegistry-DjGp22l4.js";import"./renderedTicksSlice-KcxotAMG.js";import"./index-CRj6LY-L.js";import"./index-9zLp1Hun.js";import"./axisSelectors-DOyrs0bx.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-BVkhwB-M.js";import"./tags-1ets24TJ.js";import"./Layer-Oj2fQvjr.js";import"./types-DfBAG7G0.js";import"./getTicks-BFdZQeGx.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-CQfQd1iu.js";import"./index-CkQZKZGE.js";import"./fillDefinitions-CN5h_Y6h.js";import"./CartesianChart-ByD1tsWp.js";import"./chartDataContext-CDeXGhJe.js";import"./CategoricalChart-cq_UaSs9.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-C7MBDpNx.js";import"./Rectangle-ByKrLL5e.js";import"./useAnimationId-DwyaBTCO.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-YrnqdDbT.js";import"./tooltipContext-Dj8CcWQB.js";import"./ErrorBarContext-D4dYgIXP.js";import"./activeRowSelectors-CjGEdTLq.js";import"./activeStyles-e-1sdDrt.js";import"./SetGraphicalItem-DZNlVwqT.js";import"./getZIndexFromUnknown-DBZcJt_i.js";import"./useEffectiveDataKey-B5FmdtuO.js";import"./combineBarPosition-HUMmQ0us.js";import"./Curve-0yjwFnBR.js";import"./step-C1qprHJH.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BmZWp_OB.js";import"./Dot-Bf2HygXh.js";import"./Symbols-Bg4K23Ko.js";import"./symbol-BU9hquM7.js";import"./useIsDotOffScreen-DycrXX_E.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DSRcodVH.js";import"./Sector-ZUCvsuOt.js";const Tt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Wt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <article style={{
      display: 'flex',
      flexDirection: 'column'
    }}>
        <div style={{
        width: '100%'
      }}>
          <ResponsiveContainer width="100%" height={500}>
            <ComposedChart data={pageData}>
              <Bar dataKey="pv" fill="red" yAxisId="right" />
              <Bar dataKey="uv" fill="red" yAxisId="right-mirror" />
              <Line dataKey="amt" fill="green" yAxisId="left" />
              <Line dataKey="amt" fill="green" yAxisId="left-mirror" />

              <XAxis padding={{
              left: 50,
              right: 50
            }} dataKey="name" scale="band" />
              <YAxis {...args} yAxisId="left" orientation="left" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="left-mirror" orientation="left" mirror tickCount={8} />
              <YAxis {...args} yAxisId="right" orientation="right" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="right-mirror" orientation="right" mirror tickCount={20} />

              <Tooltip />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
        <h4>
          {\`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element\`}
        </h4>
      </article>;
  },
  args: getStoryArgsFromArgsTypesObject(YAxisArgs)
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Wt as __namedExportsOrder,Tt as default};
